import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nato.js';

test('nato', () => {
  assert.equal(run(['abz']), 'Alfa Bravo Zulu');
});

test('nato rejects bad input', () => {
  assert.throws(() => run(['123']));
});
