import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rect-perimeter.js';

test('rect-perimeter', () => {
  assert.equal(run(['2.5', '4']), '13');
});

test('rect-perimeter rejects bad input', () => {
  assert.throws(() => run(['2']));
});
