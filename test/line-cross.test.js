import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/line-cross.js';

test('line-cross', () => {
  assert.equal(run(['0,0', '2,2', '0,2', '2,0']), '1,1');
  assert.equal(run(['0,0', '1,1', '0,1', '1,2']), 'parallel');
});

test('line-cross rejects bad input', () => {
  assert.throws(() => run(['0,0']));
});
