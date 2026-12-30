import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/blackjack.js';

test('blackjack', () => {
  assert.equal(run(['A', 'K']), 'blackjack');
  assert.equal(run(['A', '9', '5']), '15');
  assert.equal(run(['K', 'Q', '5']), '25 bust');
});

test('blackjack rejects bad input', () => {
  assert.throws(() => run(['X']));
});
