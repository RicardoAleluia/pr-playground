import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gray-code.js';

test('gray-code', () => {
  assert.equal(run(['2']), '00 01 11 10');
});

test('gray-code rejects bad input', () => {
  assert.throws(() => run(['13']));
});
