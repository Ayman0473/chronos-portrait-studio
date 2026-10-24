/**
 * Chronos Portrait Export Utility
 * Converts SVG data URIs, base64 raster strings, or image URLs into
 * crisp, high-quality PNG or JPEG downloadable files using an offscreen HTML5 canvas.
 */

export type ExportFormat = 'png' | 'jpeg';
export type ExportResolution = '1024' | '2048' | 'original';

export interface ExportOptions {
  format?: ExportFormat;
  quality?: number; // 0.1 to 1.0 (default 0.95 for JPEG)
  resolution?: ExportResolution;
  eraId?: string;
  eraName?: string;
  eraYear?: string;
  subjectName?: string;
  includeTimestamp?: boolean;
  backgroundColor?: string; // Used for JPEG to avoid black alpha boxes
}

export interface ExportResult {
  success: boolean;
  filename: string;
  format: ExportFormat;
  width: number;
  height: number;
  sizeKb?: number;
  error?: string;
}

/**
 * Generates an informative, standardized filename for the downloaded portrait.
 */
export function generatePortraitFilename(options: {
  eraId?: string;
  eraYear?: string;
  subjectName?: string;
  format: ExportFormat;
  resolution?: ExportResolution;
}): string {
  const sanitize = (str: string) =>
    str
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '');

  const parts: string[] = ['chronos'];

  if (options.eraId) {
    parts.push(sanitize(options.eraId));
  }

  if (options.eraYear) {
    parts.push(sanitize(options.eraYear));
  }

  if (options.subjectName) {
    parts.push(sanitize(options.subjectName));
  }

  if (options.resolution === '2048') {
    parts.push('2k');
  }

  parts.push(Date.now().toString().slice(-6));

  const ext = options.format === 'jpeg' ? 'jpg' : 'png';
  return `${parts.join('_')}.${ext}`;
}

/**
 * Loads an image from a data URI or URL into an HTMLImageElement.
 */
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => resolve(img);
    img.onerror = (err) => reject(new Error('Failed to load image source for export: ' + String(err)));

    // For SVG data URIs without explicit charset or formatting, src works directly
    img.src = src;
  });
}

/**
 * Exports an image source (SVG or raster) to a local high-quality PNG or JPEG file.
 */
export async function downloadHistoricalPortrait(
  imageSrc: string,
  options: ExportOptions = {}
): Promise<ExportResult> {
  const format: ExportFormat = options.format || 'png';
  const quality: number = options.quality ?? 0.95;
  const resolution: ExportResolution = options.resolution || '1024';

  const filename = generatePortraitFilename({
    eraId: options.eraId,
    eraYear: options.eraYear,
    subjectName: options.subjectName,
    format,
    resolution
  });

  try {
    const img = await loadImage(imageSrc);

    // Determine target canvas dimensions
    let targetWidth: number;
    let targetHeight: number;

    if (resolution === '2048') {
      targetWidth = 2048;
      targetHeight = 2048;
    } else if (resolution === '1024') {
      targetWidth = 1024;
      targetHeight = 1024;
    } else {
      targetWidth = img.naturalWidth || 1024;
      targetHeight = img.naturalHeight || 1024;
    }

    // Create offscreen canvas
    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d', { alpha: format === 'png' });

    if (!ctx) {
      throw new Error('Canvas 2D context is not available');
    }

    // High quality bicubic scaling
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // For JPEG, fill background with rich deep tone so transparent SVGs/PNGs don't become black
    if (format === 'jpeg') {
      ctx.fillStyle = options.backgroundColor || '#090b11';
      ctx.fillRect(0, 0, targetWidth, targetHeight);
    }

    // Draw the portrait image
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    // Convert canvas to Blob
    const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const blob: Blob = await new Promise((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b);
          else reject(new Error('Failed to create image blob from canvas'));
        },
        mimeType,
        quality
      );
    });

    const sizeKb = Math.round(blob.size / 1024);

    // Trigger local download via anchor
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Revoke object URL after brief delay
    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 2000);

    return {
      success: true,
      filename,
      format,
      width: targetWidth,
      height: targetHeight,
      sizeKb
    };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return {
      success: false,
      filename,
      format,
      width: 0,
      height: 0,
      error: errorMsg
    };
  }
}
