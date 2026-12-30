import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/phone-pt.js';

test('phone-pt', () => {
  assert.equal(run(['912345678']), '+351 912 345 678');
  assert.equal(run(['00351 21 123 45 67']), '+351 211 234 567');
});

test('phone-pt rejects bad input', () => {
  assert.throws(() => run(['123']));
});
