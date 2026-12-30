import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/postcode-pt.js';

test('postcode-pt', () => {
  assert.equal(run(['4000-322']), 'yes');
  assert.equal(run(['4000']), 'no');
});
