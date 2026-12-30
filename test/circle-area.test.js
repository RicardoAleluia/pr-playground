import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/circle-area.js';

test('circle-area', () => {
  assert.equal(run(['2']), '12.5664');
});

test('circle-area rejects bad input', () => {
  assert.throws(() => run(['0']));
});
