import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ean13.js';

test('ean13', () => {
  assert.equal(run(['4006381333931']), 'valid');
  assert.equal(run(['4006381333932']), 'invalid');
});

test('ean13 rejects bad input', () => {
  assert.throws(() => run(['123']));
});
