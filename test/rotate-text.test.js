import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rotate-text.js';

test('rotate-text', () => {
  assert.equal(run(['2', 'abcdef']), 'cdefab');
  assert.equal(run(['-1', 'abcdef']), 'fabcde');
});

test('rotate-text rejects bad input', () => {
  assert.throws(() => run(['2']));
});
