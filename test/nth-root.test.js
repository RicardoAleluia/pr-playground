import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nth-root.js';

test('nth-root', () => {
  assert.equal(run(['4', '81']), '3');
});

test('nth-root rejects bad input', () => {
  assert.throws(() => run(['2', '-4']));
});
