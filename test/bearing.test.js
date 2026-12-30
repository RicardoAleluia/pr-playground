import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bearing.js';

test('bearing', () => {
  assert.equal(run(['0,0', '0,10']), '90');
  assert.equal(run(['0,0', '-10,0']), '180');
});

test('bearing rejects bad input', () => {
  assert.throws(() => run(['0,0']));
});
