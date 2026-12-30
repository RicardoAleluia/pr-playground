import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/from-excel.js';

test('from-excel', () => {
  assert.equal(run(['36526']), '2000-01-01');
});

test('from-excel rejects bad input', () => {
  assert.throws(() => run(['0']));
});
