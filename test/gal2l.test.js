import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gal2l.js';

test('gal2l', () => {
  assert.equal(run(['2']), '7.5708');
});

test('gal2l rejects bad input', () => {
  assert.throws(() => run(['a']));
});
