import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/slugify.js';

test('slugify', () => {
  assert.equal(run(['Olá', 'Mundo!']), 'ola-mundo');
  assert.equal(run(['  a  b ']), 'a-b');
});
