import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bowling.js';

test('bowling', () => {
  assert.equal(run(['XXXXXXXXXXXX']), '300');
  assert.equal(run(['9-', '9-', '9-', '9-', '9-', '9-', '9-', '9-', '9-', '9-']), '90');
  assert.equal(run(['5/', '5/', '5/', '5/', '5/', '5/', '5/', '5/', '5/', '5/', '5']), '150');
});

test('bowling rejects bad input', () => {
  assert.throws(() => run(['XX']));
});
