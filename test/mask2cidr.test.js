import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mask2cidr.js';

test('mask2cidr', () => {
  assert.equal(run(['255.255.255.0']), '/24');
  assert.equal(run(['0.0.0.0']), '/0');
});

test('mask2cidr rejects bad input', () => {
  assert.throws(() => run(['255.0.255.0']));
});
