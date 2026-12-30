import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/env2json.js';

test('env2json', () => {
  assert.equal(run(['PORT=80\n# note\nNAME="my app"']), '{"PORT":"80","NAME":"my app"}');
});

test('env2json rejects bad input', () => {
  assert.throws(() => run(['hello']));
});
