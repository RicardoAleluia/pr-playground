import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/iso-duration.js';

test('iso-duration', () => {
  assert.equal(run(['PT1H30M']), '5400');
  assert.equal(run(['P1DT1S']), '86401');
});

test('iso-duration rejects bad input', () => {
  assert.throws(() => run(['P1Y']));
  assert.throws(() => run(['PT']));
});
