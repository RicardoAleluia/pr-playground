import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/diamond.js';

test('diamond', () => {
  assert.equal(run(['2']), ' *\n***\n *');
});

test('diamond rejects bad input', () => {
  assert.throws(() => run(['0']));
});
