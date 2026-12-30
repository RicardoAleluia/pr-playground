import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/g2oz.js';

test('g2oz', () => {
  assert.equal(run(['100']), '3.5274');
});

test('g2oz rejects bad input', () => {
  assert.throws(() => run(['a']));
});
