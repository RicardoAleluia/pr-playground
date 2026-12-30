import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ct2g.js';

test('ct2g', () => {
  assert.equal(run(['5']), '1');
});

test('ct2g rejects bad input', () => {
  assert.throws(() => run(['a']));
});
