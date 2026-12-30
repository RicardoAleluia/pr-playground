import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/shoelace.js';

test('shoelace', () => {
  assert.equal(run(['0,0', '4,0', '4,3']), '6');
});

test('shoelace rejects bad input', () => {
  assert.throws(() => run(['0,0', '1,1']));
});
