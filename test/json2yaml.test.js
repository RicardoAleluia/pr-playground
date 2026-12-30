import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json2yaml.js';

test('json2yaml', () => {
  assert.equal(run(['{"name": "app", "ports": [80, 443], "debug": "no"}']), 'name: app\nports:\n  - 80\n  - 443\ndebug: "no"');
});

test('json2yaml rejects bad input', () => {
  assert.throws(() => run(['{a}']));
});
