import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { healthcarePathways } from '../lib/healthcare-pathways.ts';
import { validatePracticeBank } from '../lib/practice-bank-validation.ts';

test('every registered pathway has one complete review-only practice bank', async () => {
  const directory = new URL('../content/review/practice-banks/', import.meta.url);
  const files = await readdir(directory);
  assert.deepEqual(files.sort(), healthcarePathways.map(({ id }) => `${id}.json`).sort());
  const stems = new Set();
  for (const { id, label } of healthcarePathways) {
    const bank = JSON.parse(await readFile(new URL(`${id}.json`, directory), 'utf8'));
    assert.equal(bank.pathway, label);
    assert.equal(bank.status, 'draft-awaiting-qualified-review');
    assert.ok(bank.references.length > 0, label);
    for (const reference of bank.references) {
      assert.equal(new URL(reference).protocol, 'https:', label);
    }
    assert.match(bank.authoring.prepared_on, /^\d{4}-\d{2}-\d{2}$/);
    assert.deepEqual(validatePracticeBank(bank.questions), [], label);
    const topics = new Set(bank.questions.map(({ topic }) => topic));
    assert.ok(topics.size >= 20, `${label} needs at least 20 case topics`);
    for (const { question } of bank.questions) {
      const stem = question.trim().replace(/\s+/g, ' ').toLowerCase();
      assert.ok(!stems.has(stem), `Repeated question stem: ${question}`);
      stems.add(stem);
    }
  }
  assert.equal(stems.size, 2500);
});
