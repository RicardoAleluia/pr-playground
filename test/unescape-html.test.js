import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unescape-html.js';

test('unescape-html', () => {
  assert.equal(run(['&lt;b&gt;a &amp; b&lt;/b&gt;']), '<b>a & b</b>');
});
