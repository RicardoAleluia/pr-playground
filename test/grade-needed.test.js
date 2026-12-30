import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/grade-needed.js';

test('grade-needed', () => {
  assert.equal(run(['12', '40', '14']), '17');
});

test('grade-needed rejects bad input', () => {
  assert.throws(() => run(['12', '0', '14']));
});
