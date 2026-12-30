import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/flag.js';

test('flag', () => {
  assert.equal(run(['pt']), '🇵🇹');
});

test('flag rejects bad input', () => {
  assert.throws(() => run(['prt']));
});
