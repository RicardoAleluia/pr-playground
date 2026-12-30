import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/engineering.js';

test('engineering', () => {
  assert.equal(run(['47000']), '47e3');
  assert.equal(run(['0.00012']), '120e-6');
});

test('engineering rejects bad input', () => {
  assert.throws(() => run(['a']));
});
