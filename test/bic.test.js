import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bic.js';

test('bic', () => {
  assert.equal(run(['CGDIPTPL']), 'yes');
  assert.equal(run(['CGDI']), 'no');
});
