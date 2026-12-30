import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/roman.js';

test('roman', () => {
  assert.equal(run(['2026']), 'MMXXVI');
  assert.equal(run(['1994']), 'MCMXCIV');
});

test('roman rejects bad input', () => {
  assert.throws(() => run(['4000']));
});
