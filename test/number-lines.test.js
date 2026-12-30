import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/number-lines.js';

test('number-lines', () => {
  assert.equal(run(['a\nb']), '1  a\n2  b');
});
