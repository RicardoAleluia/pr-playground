import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/twos-comp.js';

test('twos-comp', () => {
  assert.equal(run(['-5']), '11111011');
  assert.equal(run(['5']), '00000101');
});

test('twos-comp rejects bad input', () => {
  assert.throws(() => run(['128']));
});
