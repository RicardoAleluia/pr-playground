import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cobol-case.js';

test('cobol-case', () => {
  assert.equal(run(['hello bigWorld']), 'HELLO-BIG-WORLD');
});
