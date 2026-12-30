import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/wc.js';

test('wc', () => {
  assert.equal(run(['one two\nthree']), 'lines: 2\nwords: 3\ncharacters: 13');
});
