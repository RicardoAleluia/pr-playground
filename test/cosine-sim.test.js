import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cosine-sim.js';

test('cosine-sim', () => {
  assert.equal(run(['1,2', '2,4']), '1');
  assert.equal(run(['1,0', '0,1']), '0');
});

test('cosine-sim rejects bad input', () => {
  assert.throws(() => run(['1,2', '0,0']));
});
