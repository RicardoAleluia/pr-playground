import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lighten.js';

test('lighten', () => {
  assert.equal(run(['#000000', '20']), '#333333');
  assert.equal(run(['#ff0000', '100']), '#ffffff');
});

test('lighten rejects bad input', () => {
  assert.throws(() => run(['#000000']));
});
