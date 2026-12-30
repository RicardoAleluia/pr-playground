import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/prime.js';

test('prime', () => {
  assert.equal(run(['97']), 'yes');
  assert.equal(run(['91']), 'no');
  assert.equal(run(['1']), 'no');
  assert.equal(run(['2']), 'yes');
});

test('prime rejects bad input', () => {
  assert.throws(() => run(['-3']));
});
