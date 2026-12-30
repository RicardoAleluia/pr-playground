import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/port-name.js';

test('port-name', () => {
  assert.equal(run(['5432']), 'postgresql');
  assert.equal(run(['1']), 'unknown');
});

test('port-name rejects bad input', () => {
  assert.throws(() => run(['0']));
});
