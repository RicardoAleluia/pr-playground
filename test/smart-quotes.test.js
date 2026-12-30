import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/smart-quotes.js';

test('smart-quotes', () => {
  assert.equal(run(['"it\'s" \'ok\'']), '“it’s” ‘ok’');
});
