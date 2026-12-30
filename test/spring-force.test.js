import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/spring-force.js';

test('spring-force', () => {
  assert.equal(run(['200', '0.1']), '20');
});

test('spring-force rejects bad input', () => {
  assert.throws(() => run(['200']));
});
