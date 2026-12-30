import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/upside-down.js';

test('upside-down', () => {
  assert.equal(run(['hello!']), '¡ollǝɥ');
});
