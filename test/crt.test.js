import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/crt.js';

test('crt', () => {
  assert.equal(run(['2:3', '3:5', '2:7']), '23 (mod 105)');
});

test('crt rejects bad input', () => {
  assert.throws(() => run(['1:2', '0:4']));
  assert.throws(() => run(['1']));
});
