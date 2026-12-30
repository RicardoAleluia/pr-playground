import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/url-join.js';

test('url-join', () => {
  assert.equal(run(['https://a.com/docs/intro', '../img/x.png']), 'https://a.com/img/x.png');
});

test('url-join rejects bad input', () => {
  assert.throws(() => run(['https://a.com']));
});
