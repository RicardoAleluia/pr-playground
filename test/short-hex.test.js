import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/short-hex.js';

test('short-hex', () => {
  assert.equal(run(['#ffaa00']), '#fa0');
  assert.equal(run(['#fa0']), '#ffaa00');
  assert.equal(run(['#ffaa01']), '#ffaa01');
});

test('short-hex rejects bad input', () => {
  assert.throws(() => run(['red']));
});
