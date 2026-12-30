import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/escape-html.js';

test('escape-html', () => {
  assert.equal(run(['<b>a & b</b>']), '&lt;b&gt;a &amp; b&lt;/b&gt;');
});
