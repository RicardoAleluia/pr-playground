import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gib2gb.js';

test('gib2gb', () => {
  assert.equal(run(['1']), '1.0737');
});

test('gib2gb rejects bad input', () => {
  assert.throws(() => run(['a']));
});
