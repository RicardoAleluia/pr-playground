import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/strip-accents.js';

test('strip-accents', () => {
  assert.equal(run(['Olá', 'coração']), 'Ola coracao');
});
