import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lines.js';

test('lines', () => {
  assert.equal(run(['a\nb\nc']), '3');
  assert.equal(run(['']), '0');
});
