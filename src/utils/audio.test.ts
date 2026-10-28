import test from 'node:test';
import assert from 'node:assert/strict';
import { sound, SoundEngine } from './audio.ts';

test('SoundEngine initializes safely and defaults to expected values', () => {
  const engine = new SoundEngine();
  assert.equal(typeof engine.enabled, 'boolean');
  assert.equal(typeof engine.ambientEnabled, 'boolean');
  assert.equal(typeof engine.ambientVolume, 'number');
  assert.ok(engine.ambientVolume >= 0 && engine.ambientVolume <= 1);
});

test('SoundEngine subscribes and notifies on state change', () => {
  const engine = new SoundEngine();
  let callCount = 0;
  const unsubscribe = engine.subscribe(() => {
    callCount++;
  });

  engine.setSoundEnabled(true);
  assert.equal(engine.enabled, true);
  assert.ok(callCount >= 1);

  engine.setAmbientVolume(0.6);
  assert.equal(engine.ambientVolume, 0.6);
  assert.ok(callCount >= 2);

  unsubscribe();
  const prevCount = callCount;
  engine.setAmbientVolume(0.2);
  assert.equal(callCount, prevCount, 'Unsubscribed listener should not receive notifications');
});

test('SoundEngine provides era-specific resonance profiles', () => {
  const engine = new SoundEngine();

  const egypt = engine.getEraRiftProfile('ancient-egypt', -1350);
  assert.equal(egypt.baseFreq, 108.0);
  assert.equal(egypt.harmonicFreq, 162.0);
  assert.ok(egypt.riftDescription.includes('108 Hz'));

  const renaissance = engine.getEraRiftProfile('renaissance-florence', 1505);
  assert.equal(renaissance.baseFreq, 220.0);
  assert.equal(renaissance.harmonicFreq, 330.0);
  assert.ok(renaissance.riftDescription.includes('220 Hz'));

  const apollo = engine.getEraRiftProfile('space-age-apollo', 1969);
  assert.equal(apollo.baseFreq, 293.6);
  assert.ok(apollo.riftDescription.includes('293 Hz'));

  // Test dynamic calculation for custom arbitrary years
  const prehistoric = engine.getEraRiftProfile('custom-prehistoric', -5000);
  assert.ok(prehistoric.baseFreq >= 60 && prehistoric.baseFreq <= 260);
  assert.ok(prehistoric.harmonicFreq > prehistoric.baseFreq);
});

test('SoundEngine methods execute without errors in Node environment', () => {
  const engine = new SoundEngine();

  assert.doesNotThrow(() => {
    engine.playTick();
    engine.playWarp();
    engine.playSuccess();
    engine.playRiftPulse();
    engine.previewRiftSoundscape(100);
    engine.updateEraRift({ id: 'ancient-rome', year: -44, name: 'Roman Republic' });
    engine.stopAmbientRift();
  });
});

test('SoundEngine ambient toggle updates running state and resonance telemetry', () => {
  const engine = new SoundEngine();
  engine.setAmbientEnabled(false);
  assert.equal(engine.ambientEnabled, false);

  const info = engine.getActiveResonanceInfo();
  assert.ok(info.eraName);
  assert.ok(info.frequencyHz > 0);
  assert.ok(info.description);
});
