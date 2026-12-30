import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/http-status.js';

test('http-status', () => {
  assert.equal(run(['404']), 'Not Found');
});

test('http-status rejects bad input', () => {
  assert.throws(() => run(['999']));
});
