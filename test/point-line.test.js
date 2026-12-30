import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/point-line.js';

test('point-line', () => {
  assert.equal(run(['3,5', '0,0', '1,0']), '5');
});

test('point-line rejects bad input', () => {
  assert.throws(() => run(['0,0', '1,1', '1,1']));
});
