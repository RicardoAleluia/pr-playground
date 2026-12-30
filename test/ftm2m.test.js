import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ftm2m.js';

test('ftm2m', () => {
  assert.equal(run(['10']), '18.288');
});

test('ftm2m rejects bad input', () => {
  assert.throws(() => run(['a']));
});
