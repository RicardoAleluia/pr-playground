import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/from-julian.js';

test('from-julian', () => {
  assert.equal(run(['2451545']), '2000-01-01');
});

test('from-julian rejects bad input', () => {
  assert.throws(() => run(['0']));
});
