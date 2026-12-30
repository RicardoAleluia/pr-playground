import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/byte-length.js';

test('byte-length', () => {
  assert.equal(run(['olá']), '4');
});
