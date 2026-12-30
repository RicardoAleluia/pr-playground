import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/m2yd.js';

test('m2yd', () => {
  assert.equal(run(['91.44']), '100');
});

test('m2yd rejects bad input', () => {
  assert.throws(() => run(['a']));
});
