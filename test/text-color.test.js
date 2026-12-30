import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/text-color.js';

test('text-color', () => {
  assert.equal(run(['#ffff00']), 'black');
  assert.equal(run(['#000080']), 'white');
});

test('text-color rejects bad input', () => {
  assert.throws(() => run(['red']));
});
