import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/midrange.js';

test('midrange', () => {
  assert.equal(run(['2', '9', '4']), '5.5');
});

test('midrange rejects bad input', () => {
  assert.throws(() => run(['a']));
});
