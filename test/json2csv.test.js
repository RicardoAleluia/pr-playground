import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json2csv.js';

test('json2csv', () => {
  assert.equal(run(['[{"name": "Ana", "city": "Porto, PT"}, {"name": "Rui"}]']), 'name,city\nAna,"Porto, PT"\nRui,');
});

test('json2csv rejects bad input', () => {
  assert.throws(() => run(['5']));
});
