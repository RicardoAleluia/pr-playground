import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/html-entities.js';

test('html-entities', () => {
  assert.equal(run(['olá 🚀']), 'ol&#225; &#128640;');
});
