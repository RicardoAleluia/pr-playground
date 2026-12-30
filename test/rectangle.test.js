import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rectangle.js';

test('rectangle', () => {
  assert.equal(run(['4', '3']), '****\n*  *\n****');
});

test('rectangle rejects bad input', () => {
  assert.throws(() => run(['4']));
});
