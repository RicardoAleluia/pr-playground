import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/haversine.js';

test('haversine', () => {
  assert.equal(run(['0,0', '0,90']), '10007.5');
  assert.equal(run(['0,0', '0,0']), '0');
});

test('haversine rejects bad input', () => {
  assert.throws(() => run(['0,0']));
  assert.throws(() => run(['95,0', '0,0']));
});
