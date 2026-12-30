import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/snell.js';

test('snell', () => {
  assert.equal(run(['1', '1.5', '30']), '19.47');
  assert.equal(run(['1.5', '1', '60']), 'total reflection');
});

test('snell rejects bad input', () => {
  assert.throws(() => run(['1', '1.5']));
});
