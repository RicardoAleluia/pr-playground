import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/vin.js';

test('vin', () => {
  assert.equal(run(['1M8GDM9AXKP042788']), 'valid');
  assert.equal(run(['1M8GDM9A1KP042788']), 'invalid');
});

test('vin rejects bad input', () => {
  assert.throws(() => run(['123']));
});
