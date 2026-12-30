import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/poker-hand.js';

test('poker-hand', () => {
  assert.equal(run(['TH', 'JH', 'QH', 'KH', 'AH']), 'royal flush');
  assert.equal(run(['2H', '2D', '2S', 'KC', 'KD']), 'full house');
  assert.equal(run(['AH', '2D', '3S', '4C', '5D']), 'straight');
});

test('poker-hand rejects bad input', () => {
  assert.throws(() => run(['TH']));
});
