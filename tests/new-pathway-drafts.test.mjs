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

test('new pathway question drafts are well formed and kept out of production', async () => {
  const outlines = JSON.parse(await readFile(new URL('../content/review/six-new-pathways.json', import.meta.url), 'utf8'));
  const content = JSON.parse(await readFile(new URL('../content/review/six-new-practice-drafts.json', import.meta.url), 'utf8'));
  assert.equal(content.status, 'draft-awaiting-qualified-review');
  assert.deepEqual(new Set(content.banks.map(bank => bank.pathway)), new Set(outlines.pathways.map(path => path.label)));
  for (const bank of content.banks) {
    assert.equal(new URL(bank.source).protocol, 'https:');
    const questions = new Set();
    for (const item of bank.questions) {
      assert.ok(item.topic && item.question && item.explanation);
      assert.equal(item.choices.length, 4);
      assert.equal(new Set(item.choices).size, 4);
      assert.equal(item.choices.filter(choice => choice === item.answer).length, 1);
      assert.ok(!questions.has(item.question));
      questions.add(item.question);
    }
  }
});
