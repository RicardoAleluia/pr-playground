import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ema.js';

test('ema', () => {
  assert.equal(run(['3', '2', '4', '8']), '2 3 5.5');
});

test('ema rejects bad input', () => {
  assert.throws(() => run(['0', '1']));
  assert.throws(() => run(['3']));
});
