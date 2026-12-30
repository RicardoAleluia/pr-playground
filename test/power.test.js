import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/power.js';

test('power', () => {
  assert.equal(run(['2', '64']), '18446744073709551616');
});

test('power rejects bad input', () => {
  assert.throws(() => run(['2', '-1']));
});
