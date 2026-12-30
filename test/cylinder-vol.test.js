import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cylinder-vol.js';

test('cylinder-vol', () => {
  assert.equal(run(['1', '2']), '6.2832');
});

test('cylinder-vol rejects bad input', () => {
  assert.throws(() => run(['1']));
});
