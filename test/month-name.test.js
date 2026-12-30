import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/month-name.js';

test('month-name', () => {
  assert.equal(run(['2']), 'February');
});

test('month-name rejects bad input', () => {
  assert.throws(() => run(['13']));
});
