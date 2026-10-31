export type DriftRiskLevel = 'optimal' | 'stable' | 'caution' | 'warning' | 'critical';

export interface TemporalStabilityResult {
  stabilityPercent: number;
  driftPercent: number;
  editCount: number;
  riskLevel: DriftRiskLevel;
  statusLabel: string;
  statusDescription: string;
  primaryColor: string;
  glowColor: string;
  fluxDragGhz: number;
  paradoxProbabilityPercent: number;
}

/**
 * Calculates temporal stability and quantum drift based on the number of edits performed on a portrait.
 * Stability begins at 100% for a pristine portrait and gently decays as successive timeline modifications
 * compound quantum paradox flux.
 */
export function calculateTemporalStability(editCount: number): TemporalStabilityResult {
  const safeEdits = Math.max(0, Math.floor(editCount));

  if (safeEdits === 0) {
    return {
      stabilityPercent: 100,
      driftPercent: 0,
      editCount: 0,
      riskLevel: 'optimal',
      statusLabel: 'Pristine Anchor',
      statusDescription: 'Quantum continuum fully coherent. Zero paradox distortion detected.',
      primaryColor: '#10b981', // emerald-500
      glowColor: 'rgba(16, 185, 129, 0.4)',
      fluxDragGhz: 0.12,
      paradoxProbabilityPercent: 0.2
    };
  }

  // Smooth compounding decay: each modification introduces ~10-12% quantum decoherence
  // formula: 100 * (0.89 ^ edits), clamped to minimum threshold of 8%
  const rawStability = Math.round(100 * Math.pow(0.89, safeEdits));
  const stabilityPercent = Math.max(8, Math.min(100, rawStability));
  const driftPercent = 100 - stabilityPercent;

  let riskLevel: DriftRiskLevel;
  let statusLabel: string;
  let statusDescription: string;
  let primaryColor: string;
  let glowColor: string;

  if (stabilityPercent >= 85) {
    riskLevel = 'optimal';
    statusLabel = 'Coherent State';
    statusDescription = 'Minor localized wave flutter. Timeline remains securely tethered to prime epoch.';
    primaryColor: '#10b981'; // emerald-500
    primaryColor = '#10b981';
    glowColor = 'rgba(16, 185, 129, 0.4)';
  } else if (stabilityPercent >= 70) {
    riskLevel = 'stable';
    statusLabel = 'Nominal Flux';
    statusDescription = 'Multi-layer historical edits causing gentle ripple effects along the temporal vector.';
    primaryColor = '#06b6d4'; // cyan-500
    glowColor = 'rgba(6, 182, 212, 0.4)';
  } else if (stabilityPercent >= 50) {
    riskLevel = 'caution';
    statusLabel = 'Moderate Drift';
    statusDescription = 'Noticeable chrono-drag. Consecutive modifications are eroding timeline fidelity.';
    primaryColor = '#f59e0b'; // amber-500
    glowColor = 'rgba(245, 158, 11, 0.4)';
  } else if (stabilityPercent >= 30) {
    riskLevel = 'warning';
    statusLabel = 'Elevated Perturbation';
    statusDescription = 'Significant temporal decoherence. Paradox resistance field is weakening rapidly.';
    primaryColor = '#f97316'; // orange-500
    glowColor = 'rgba(249, 115, 22, 0.4)';
  } else {
    riskLevel = 'critical';
    statusLabel = 'Critical Decoherence';
    statusDescription = 'Severe continuum fracture warning! Subject is at risk of permanent timeline displacement.';
    primaryColor = '#ef4444'; // red-500
    glowColor = 'rgba(239, 68, 68, 0.45)';
  }

  // Derived quantum metrics
  const fluxDragGhz = Math.round((0.12 + safeEdits * 1.84) * 100) / 100;
  const paradoxProbabilityPercent = Math.min(99.4, Math.round((driftPercent * 0.92 + safeEdits * 2.1) * 10) / 10);

  return {
    stabilityPercent,
    driftPercent,
    editCount: safeEdits,
    riskLevel,
    statusLabel,
    statusDescription,
    primaryColor,
    glowColor,
    fluxDragGhz,
    paradoxProbabilityPercent
  };
}
