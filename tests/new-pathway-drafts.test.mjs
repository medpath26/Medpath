import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { healthcarePathways } from '../lib/healthcare-pathways.ts';

test('six additional pathways have distinct introductory topics', async () => {
  const data = JSON.parse(await readFile(new URL('../content/review/six-new-pathways.json', import.meta.url), 'utf8'));
  assert.equal(data.status, 'introductory-outline-in-development');
  assert.equal(data.pathways.length, 6);
  assert.equal(healthcarePathways.length, 25);
  assert.equal(new Set(data.pathways.map(path => path.id)).size, 6);
  for (const path of data.pathways) {
    assert.ok(healthcarePathways.some(existing => existing.id === path.id && existing.label === path.label), path.id);
    assert.equal(new URL(path.career_reference).protocol, 'https:');
    assert.equal(path.topics.length, 20, path.label);
    assert.equal(new Set(path.topics).size, 20, path.label);
  }
});
