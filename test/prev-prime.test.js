import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/prev-prime.js';

test('prev-prime', () => {
  assert.equal(run(['14']), '13');
});

test('prev-prime rejects bad input', () => {
  assert.throws(() => run(['2']));
});
