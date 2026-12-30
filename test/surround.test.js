import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/surround.js';

test('surround', () => {
  assert.equal(run(['**', 'bold', 'text']), '**bold text**');
});

test('surround rejects bad input', () => {
  assert.throws(() => run([]));
});
