import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/playfair.js';

test('playfair', () => {
  assert.equal(run(['playfair example', 'hide', 'the', 'gold', 'in', 'the', 'tree', 'stump']), 'bmodzbxdnabekudmuixmmouvif');
});

test('playfair rejects bad input', () => {
  assert.throws(() => run(['key']));
});
