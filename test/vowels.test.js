import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/vowels.js';

test('vowels', () => {
  assert.equal(run(['Olá', 'mundo']), '4');
  assert.equal(run(['xyz']), '0');
});
