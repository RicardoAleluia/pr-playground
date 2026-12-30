import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/csv2json.js';

test('csv2json', () => {
  assert.equal(run(['name,city\nAna,"Porto, PT"\nRui,Faro']), '[{"name":"Ana","city":"Porto, PT"},{"name":"Rui","city":"Faro"}]');
});

test('csv2json rejects bad input', () => {
  assert.throws(() => run(['name,city']));
});
