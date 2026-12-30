import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/to-unix.js';

test('to-unix', () => {
  assert.equal(run(['2001-09-09T01:46:40Z']), '1000000000');
  assert.equal(run(['1970-01-02']), '86400');
  assert.equal(run(['1970-01-01T01:00']), '3600');
});

test('to-unix rejects bad input', () => {
  assert.throws(() => run(['tomorrow']));
});
