import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/npr.js';

test('npr', () => {
  assert.equal(run(['5', '2']), '20');
});

test('npr rejects bad input', () => {
  assert.throws(() => run(['2', '5']));
});
