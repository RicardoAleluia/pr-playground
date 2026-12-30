import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/circled.js';

test('circled', () => {
  assert.equal(run(['Ab10']), 'Ⓐⓑ①⓪');
});
