import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mix-colors.js';

test('mix-colors', () => {
  assert.equal(run(['#ff0000', '#0000ff']), '#800080');
  assert.equal(run(['#000000', '#ffffff', '20']), '#333333');
});

test('mix-colors rejects bad input', () => {
  assert.throws(() => run(['#ff0000']));
});
