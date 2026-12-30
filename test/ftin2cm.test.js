import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ftin2cm.js';

test('ftin2cm', () => {
  assert.equal(run(["5'11"]), '180.34');
  assert.equal(run(['6', '0']), '182.88');
});

test('ftin2cm rejects bad input', () => {
  assert.throws(() => run(['tall']));
});
