import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/possessive.js';

test('possessive', () => {
  assert.equal(run(['Maria']), "Maria's");
  assert.equal(run(['James']), "James'");
});

test('possessive rejects bad input', () => {
  assert.throws(() => run([]));
});
