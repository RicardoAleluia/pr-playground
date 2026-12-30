import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sector-area.js';

test('sector-area', () => {
  assert.equal(run(['2', '90']), '3.1416');
});

test('sector-area rejects bad input', () => {
  assert.throws(() => run(['2', '400']));
});
