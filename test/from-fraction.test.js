import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/from-fraction.js';

test('from-fraction', () => {
  assert.equal(run(['3/4']), '0.75');
});

test('from-fraction rejects bad input', () => {
  assert.throws(() => run(['1/0']));
});
