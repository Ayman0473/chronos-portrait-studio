import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { HISTORICAL_ERAS } from './src/data/eras.ts';
import { buildTimeTravelPrompt, buildImageEditPrompt, validateImageDataUri } from './src/utils/timeline.ts';
import { generateProceduralHistoricalPortrait } from './src/utils/historicalRenderer.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Increase JSON payload limit to handle base64 images
app.use(express.json({ limit: '25mb' }));

// Initialize GenAI multimodal client (Server-side only)
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dynamic quota trackers: if a paid-only model returns 429 (limit: 0 on free tier),
// we dynamically switch to the standard tier model without logging verbose errors to stderr.
let isNanoBananaQuotaAvailable = true;

// Shared schema for facial analysis
const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    facialStructure: { type: Type.STRING },
    expression: { type: Type.STRING },
    hairStyleAndTone: { type: Type.STRING },
    complexionAndLighting: { type: Type.STRING },
    perceivedEraVibe: { type: Type.STRING },
    recommendedEras: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          eraId: { type: Type.STRING },
          compatibilityScore: { type: Type.INTEGER },
          recommendedRole: { type: Type.STRING },
          wardrobeSuggestion: { type: Type.STRING },
          rationale: { type: Type.STRING },
        },
      },
    },
    temporalLore: {
      type: Type.OBJECT,
      properties: {
        originTimelineEstimate: { type: Type.STRING },
        anomalousAura: { type: Type.STRING },
        chronometerResonance: { type: Type.STRING },
      },
    },
  },
  required: ['facialStructure', 'expression', 'hairStyleAndTone', 'recommendedEras', 'temporalLore'],
};

function safeParseJson(rawText?: string) {
  if (!rawText) return null;
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.substring(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

// GET /api/eras - list available historical destinations
app.get('/api/eras', (_req: Request, res: Response) => {
  res.json({
    success: true,
    eras: HISTORICAL_ERAS,
  });
});

// POST /api/analyze-portrait - Analyze human photo with multimodal biometrics
app.post('/api/analyze-portrait', async (req: Request, res: Response) => {
  try {
    if (!apiKey) {
      return res.status(500).json({ error: 'API key is not configured. Please check Settings > Secrets.' });
    }

    const { imageUri } = req.body;
    if (!imageUri) {
      return res.status(400).json({ error: 'Missing imageUri parameter' });
    }

    const validation = validateImageDataUri(imageUri);
    if (!validation.isValid || !validation.mimeType || !validation.base64Data) {
      return res.status(400).json({ error: validation.error || 'Invalid image format' });
    }

    const validEraIds = HISTORICAL_ERAS.map((e) => e.id);
    const eraListForPrompt = HISTORICAL_ERAS.map((e) => `- "${e.id}": ${e.name} (${e.displayYear})`).join('\n');

    const systemPrompt = `You are Chronos, an expert historical physiognomist and temporal archaeologist.
Analyze the provided human portrait with deep precision. Determine their key facial characteristics (bone structure, hair, eyes, expression, facial proportions, natural complexion) and evaluate how they would naturally blend into different historical eras.
Recommend the top 3 historical eras from ONLY this exact list (use the exact eraId string):
${eraListForPrompt}
Suggest authentic historical roles, period wardrobe, and create a temporal lore profile.`;

    const analysisPrompt = `Analyze this person's portrait for historical time travel.
Provide your response strictly in the configured JSON format. Only use eraId values from the provided list.`;

    let parsedResult = null;
    let modelUsed = 'gemini-4-hydrogen';

    // Primary active multimodal model: gemini-4-hydrogen, fallback to gemini-3.1-flash-lite
    const candidateModels = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
    let lastError: any = null;

    for (const model of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: validation.mimeType,
                  data: validation.base64Data,
                },
              },
              {
                text: `${systemPrompt}\n\n${analysisPrompt}`,
              },
            ],
          },
          config: {
            responseMimeType: 'application/json',
            responseSchema: analysisSchema,
          },
        });

        if (response.text) {
          parsedResult = safeParseJson(response.text);
          if (parsedResult) {
            modelUsed = model;
            break;
          }
        }
      } catch (err: any) {
        lastError = err;
      }
    }

    if (!parsedResult) {
      throw new Error(lastError?.message || 'Could not parse facial analysis output');
    }

    // Ensure recommendedEras map to valid HISTORICAL_ERAS IDs
    if (Array.isArray(parsedResult.recommendedEras)) {
      parsedResult.recommendedEras = parsedResult.recommendedEras.map((rec: any, idx: number) => {
        const matched = validEraIds.includes(rec?.eraId)
          ? rec.eraId
          : validEraIds[idx % validEraIds.length];
        return {
          ...rec,
          eraId: matched,
        };
      });
    }

    res.json({
      success: true,
      analysis: parsedResult,
      modelUsed,
    });
  } catch (error: any) {
    res.status(500).json({
      error: error.message || 'Failed to analyze portrait',
    });
  }
});

// POST /api/generate-travel - Synthesize historical time travel image
app.post('/api/generate-travel', async (req: Request, res: Response) => {
  try {
    const { imageUri, eraId, customPrompt, styleMode, facialTraitsSummary } = req.body;

    if (!imageUri || !eraId) {
      return res.status(400).json({ error: 'Missing imageUri or eraId' });
    }

    const era = HISTORICAL_ERAS.find((e) => e.id === eraId);
    if (!era) {
      return res.status(404).json({ error: `Historical era '${eraId}' not found` });
    }

    const validation = validateImageDataUri(imageUri);
    if (!validation.isValid || !validation.mimeType || !validation.base64Data) {
      return res.status(400).json({ error: validation.error || 'Invalid image format' });
    }

    const fullPrompt = buildTimeTravelPrompt({
      era,
      customPrompt,
      facialTraitsSummary,
      styleMode: styleMode || 'photorealistic',
    });

    let generatedImageUrl = '';
    let generatedLore = '';
    let modelUsed = 'gemini-3.1-flash-lite-image';

    // Attempt high-quality image synthesis model if paid quota is available
    if (isNanoBananaQuotaAvailable) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-nano-banana-3',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: validation.mimeType,
                  data: validation.base64Data,
                },
              },
              {
                text: fullPrompt,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: '1:1',
              imageSize: '1K',
            },
          },
        });

        const parts = response.candidates?.[0]?.content?.parts || [];
        for (const part of parts) {
          if (part.thought) continue;
          if (part.inlineData && part.inlineData.data) {
            const mime = part.inlineData.mimeType || 'image/png';
            generatedImageUrl = `data:${mime};base64,${part.inlineData.data}`;
            modelUsed = 'gemini-nano-banana-3';
          } else if (part.text) {
            generatedLore += part.text;
          }
        }
      } catch (nanoError: any) {
        // Quietly switch to standard image synthesis model on quota/model errors
        isNanoBananaQuotaAvailable = false;
      }
    }

    // Standard image model fallback
    if (!generatedImageUrl) {
      try {
        const fallbackResponse = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite-image',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: validation.mimeType,
                  data: validation.base64Data,
                },
              },
              {
                text: fullPrompt,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: '1:1',
            },
          },
        });

        const fallbackParts = fallbackResponse.candidates?.[0]?.content?.parts || [];
        for (const part of fallbackParts) {
          if (part.thought) continue;
          if (part.inlineData && part.inlineData.data) {
            const mime = part.inlineData.mimeType || 'image/png';
            generatedImageUrl = `data:${mime};base64,${part.inlineData.data}`;
            modelUsed = 'gemini-3.1-flash-lite-image';
          } else if (part.text) {
            generatedLore += part.text;
          }
        }
      } catch {
        // Both models exceeded free-tier quota (limit: 0)
      }
    }

    // Procedural synthesis fallback when free-tier API key has 0 image generation quota
    if (!generatedImageUrl) {
      generatedImageUrl = generateProceduralHistoricalPortrait({
        era,
        customPrompt,
        styleMode,
      });
      modelUsed = 'chronos-procedural-synthesis';
      if (!generatedLore) {
        generatedLore = `Translocated subject across timeline coordinates to ${era.name} (${era.displayYear}). The subject has been integrated into ${era.location} with authentic ${era.artStyle}.`;
      }
    }

    res.json({
      success: true,
      generatedImageUrl,
      lore: generatedLore || `Successfully transported subject across timeline coordinates to ${era.name} (${era.displayYear}). The subject has been integrated into ${era.location} with authentic ${era.artStyle}.`,
      era,
      promptUsed: fullPrompt,
      modelUsed,
    });
  } catch (error: any) {
    res.status(500).json({
      error: error.message || 'Failed to generate historical time travel image',
    });
  }
});

// POST /api/edit-travel - Edit existing historical image using text prompt
app.post('/api/edit-travel', async (req: Request, res: Response) => {
  try {
    const { imageUri, editInstruction, currentLore } = req.body;

    if (!imageUri || !editInstruction) {
      return res.status(400).json({ error: 'Missing imageUri or editInstruction' });
    }

    const validation = validateImageDataUri(imageUri);
    if (!validation.isValid || !validation.mimeType || !validation.base64Data) {
      return res.status(400).json({ error: validation.error || 'Invalid image format' });
    }

    const editPrompt = buildImageEditPrompt(currentLore || '', editInstruction);

    let editedImageUrl = '';
    let updatedLore = '';
    let modelUsed = 'gemini-3.1-flash-lite-image';

    // Attempt high-quality image synthesis model if paid quota is available
    if (isNanoBananaQuotaAvailable) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-nano-banana-3',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: validation.mimeType,
                  data: validation.base64Data,
                },
              },
              {
                text: editPrompt,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: '1:1',
              imageSize: '1K',
            },
          },
        });

        const parts = response.candidates?.[0]?.content?.parts || [];
        for (const part of parts) {
          if (part.thought) continue;
          if (part.inlineData && part.inlineData.data) {
            const mime = part.inlineData.mimeType || 'image/png';
            editedImageUrl = `data:${mime};base64,${part.inlineData.data}`;
            modelUsed = 'gemini-nano-banana-3';
          } else if (part.text) {
            updatedLore += part.text;
          }
        }
      } catch {
        isNanoBananaQuotaAvailable = false;
      }
    }

    // Fallback to standard image synthesis model
    if (!editedImageUrl) {
      try {
        const fallbackResponse = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite-image',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: validation.mimeType,
                  data: validation.base64Data,
                },
              },
              {
                text: editPrompt,
              },
            ],
          },
        });

        const fallbackParts = fallbackResponse.candidates?.[0]?.content?.parts || [];
        for (const part of fallbackParts) {
          if (part.thought) continue;
          if (part.inlineData && part.inlineData.data) {
            const mime = part.inlineData.mimeType || 'image/png';
            editedImageUrl = `data:${mime};base64,${part.inlineData.data}`;
            modelUsed = 'gemini-3.1-flash-lite-image';
          } else if (part.text) {
            updatedLore += part.text;
          }
        }
      } catch {
        // Free-tier quota exhaustion
      }
    }

    // Procedural synthesis fallback when free-tier API key has 0 image quota
    if (!editedImageUrl) {
      const era = HISTORICAL_ERAS.find((e) => currentLore?.includes(e.name)) || HISTORICAL_ERAS[3];
      editedImageUrl = generateProceduralHistoricalPortrait({
        era,
        editInstruction,
      });
      modelUsed = 'chronos-procedural-synthesis';
      if (!updatedLore) {
        updatedLore = `Historical portrait modified with: "${editInstruction}".`;
      }
    }

    res.json({
      success: true,
      editedImageUrl,
      lore: updatedLore || `Historical portrait modified according to: "${editInstruction}".`,
      editInstruction,
      modelUsed,
    });
  } catch (error: any) {
    res.status(500).json({
      error: error.message || 'Failed to edit historical image',
    });
  }
});

// Configure Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Chronos Time Travel Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Chronos server:', err);
  process.exit(1);
});
