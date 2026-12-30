import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bulls-cows.js';

test('bulls-cows', () => {
  assert.equal(run(['1807', '7810']), '1 bulls, 3 cows');
});

test('bulls-cows rejects bad input', () => {
  assert.throws(() => run(['1807', '1']));
});
