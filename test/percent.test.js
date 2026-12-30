import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/percent.js';

test('percent', () => {
  assert.equal(run(['25', '200']), '12.5%');
  assert.equal(run(['1', '3']), '33.33%');
});

test('percent rejects bad input', () => {
  assert.throws(() => run(['1', '0']));
});
