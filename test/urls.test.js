import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/urls.js';

test('urls', () => {
  assert.equal(run(['see https://a.com/x, or http://b.org.']), 'https://a.com/x\nhttp://b.org');
  assert.equal(run(['nothing', 'here']), 'none');
});
