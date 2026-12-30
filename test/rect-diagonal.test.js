import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rect-diagonal.js';

test('rect-diagonal', () => {
  assert.equal(run(['6', '8']), '10');
});

test('rect-diagonal rejects bad input', () => {
  assert.throws(() => run(['2']));
});
