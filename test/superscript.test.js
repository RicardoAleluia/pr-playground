import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/superscript.js';

test('superscript', () => {
  assert.equal(run(['-12']), '⁻¹²');
});
