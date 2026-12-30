import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/shell-quote.js';

test('shell-quote', () => {
  assert.equal(run(['echo', "it's ok"]), "echo 'it'\\''s ok'");
});
