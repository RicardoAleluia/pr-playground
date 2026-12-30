import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/screen-size.js';

test('screen-size', () => {
  assert.equal(run(['5', '4:3']), '4.00 x 3.00');
});

test('screen-size rejects bad input', () => {
  assert.throws(() => run(['5']));
});
