import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unoctal.js';

test('unoctal', () => {
  assert.equal(run(['755']), '493');
});

test('unoctal rejects bad input', () => {
  assert.throws(() => run(['89']));
});
