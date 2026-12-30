import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/letters.js';

test('letters', () => {
  assert.equal(run(['Olá, 123!']), '3');
});
