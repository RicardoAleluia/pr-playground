import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tbsp2ml.js';

test('tbsp2ml', () => {
  assert.equal(run(['2']), '29.5735');
});

test('tbsp2ml rejects bad input', () => {
  assert.throws(() => run(['a']));
});
