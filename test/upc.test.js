import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/upc.js';

test('upc', () => {
  assert.equal(run(['036000291452']), 'valid');
  assert.equal(run(['036000291453']), 'invalid');
});

test('upc rejects bad input', () => {
  assert.throws(() => run(['123']));
});
