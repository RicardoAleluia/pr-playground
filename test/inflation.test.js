import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/inflation.js';

test('inflation', () => {
  assert.equal(run(['100', '10', '2']), '121.00');
});

test('inflation rejects bad input', () => {
  assert.throws(() => run(['100', '10']));
});
