import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTemporalStability } from './temporalDrift.ts';

test('calculateTemporalStability returns 100% stability for 0 edits', () => {
  const result = calculateTemporalStability(0);
  assert.equal(result.stabilityPercent, 100);
  assert.equal(result.driftPercent, 0);
  assert.equal(result.editCount, 0);
  assert.equal(result.riskLevel, 'optimal');
  assert.equal(result.primaryColor, '#10b981');
  assert.ok(result.statusLabel.includes('Pristine'));
});

test('calculateTemporalStability gracefully handles negative or floating inputs', () => {
  const result = calculateTemporalStability(-3);
  assert.equal(result.stabilityPercent, 100);
  assert.equal(result.editCount, 0);

  const floatResult = calculateTemporalStability(2.7);
  assert.equal(floatResult.editCount, 2);
  assert.ok(floatResult.stabilityPercent < 100);
});

test('calculateTemporalStability dynamically decreases stability as edits increase', () => {
  const edit1 = calculateTemporalStability(1);
  const edit2 = calculateTemporalStability(2);
  const edit4 = calculateTemporalStability(4);
  const edit8 = calculateTemporalStability(8);

  assert.ok(edit1.stabilityPercent < 100);
  assert.ok(edit2.stabilityPercent < edit1.stabilityPercent);
  assert.ok(edit4.stabilityPercent < edit2.stabilityPercent);
  assert.ok(edit8.stabilityPercent < edit4.stabilityPercent);

  assert.equal(edit1.stabilityPercent + edit1.driftPercent, 100);
  assert.equal(edit4.stabilityPercent + edit4.driftPercent, 100);
});

test('calculateTemporalStability transitions through risk levels and respects minimum floor', () => {
  const mild = calculateTemporalStability(1);
  assert.ok(mild.riskLevel === 'optimal' || mild.riskLevel === 'stable');

  const caution = calculateTemporalStability(4);
  assert.ok(caution.riskLevel === 'caution' || caution.riskLevel === 'warning');

  const critical = calculateTemporalStability(15);
  assert.equal(critical.riskLevel, 'critical');
  assert.ok(critical.stabilityPercent >= 8, 'Should never drop below 8% minimum threshold');
  assert.equal(critical.primaryColor, '#ef4444');
  assert.ok(critical.paradoxProbabilityPercent > 50);
});
