import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/in2mm.js';

test('in2mm', () => {
  assert.equal(run(['0.5']), '12.7');
});

test('in2mm rejects bad input', () => {
  assert.throws(() => run(['a']));
});
