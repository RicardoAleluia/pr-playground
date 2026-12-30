import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rect-area.js';

test('rect-area', () => {
  assert.equal(run(['2.5', '4']), '10');
});

test('rect-area rejects bad input', () => {
  assert.throws(() => run(['2']));
});
