import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/html-list.js';

test('html-list', () => {
  assert.equal(run(['tea', 'a < b']), '<ul>\n  <li>tea</li>\n  <li>a &lt; b</li>\n</ul>');
});

test('html-list rejects bad input', () => {
  assert.throws(() => run([]));
});
