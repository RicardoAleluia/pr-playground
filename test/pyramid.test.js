import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pyramid.js';

test('pyramid', () => {
  assert.equal(run(['3']), '  *\n ***\n*****');
});

test('pyramid rejects bad input', () => {
  assert.throws(() => run(['0']));
});
