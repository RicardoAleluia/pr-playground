import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/camel2css.js';

test('camel2css', () => {
  assert.equal(run(['backgroundColor']), 'background-color');
  assert.equal(run(['WebkitTransition']), '-webkit-transition');
});

test('camel2css rejects bad input', () => {
  assert.throws(() => run(['1a']));
});
