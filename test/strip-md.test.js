import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/strip-md.js';

test('strip-md', () => {
  assert.equal(run(['# Hi\nsee **this** [link](http://a.com) and *that*']), 'Hi\nsee this link and that');
});
