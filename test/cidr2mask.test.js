import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cidr2mask.js';

test('cidr2mask', () => {
  assert.equal(run(['/20']), '255.255.240.0');
  assert.equal(run(['0']), '0.0.0.0');
});

test('cidr2mask rejects bad input', () => {
  assert.throws(() => run(['/33']));
});
