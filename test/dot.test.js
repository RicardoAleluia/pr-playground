import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dot.js';

test('dot', () => {
  assert.equal(run(['1,2,3', '4,5,6']), '32');
});

test('dot rejects bad input', () => {
  assert.throws(() => run(['1,2', '1']));
});
