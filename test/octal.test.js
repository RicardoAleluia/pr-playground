import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/octal.js';

test('octal', () => {
  assert.equal(run(['493']), '755');
});

test('octal rejects bad input', () => {
  assert.throws(() => run(['1.5']));
});
