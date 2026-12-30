import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/two-squares.js';

test('two-squares', () => {
  assert.equal(run(['25']), '0² + 5²\n3² + 4²');
  assert.equal(run(['7']), 'none');
});

test('two-squares rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
