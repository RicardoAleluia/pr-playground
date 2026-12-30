import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/css-min.js';

test('css-min', () => {
  assert.equal(run(['a { color: red; /* x */ margin: 0 auto; }']), 'a{color:red;margin:0 auto}');
});
