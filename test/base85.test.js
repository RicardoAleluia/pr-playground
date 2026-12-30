import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/base85.js';

test('base85', () => {
  assert.equal(run(['Man ']), '9jqo^');
  assert.equal(run(['Man']), '9jqo');
});
