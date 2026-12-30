import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/life-step.js';

test('life-step', () => {
  assert.equal(run(['.#.', '.#.', '.#.']), '...\n###\n...');
});

test('life-step rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
