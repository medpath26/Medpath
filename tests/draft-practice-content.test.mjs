import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { healthcarePathways } from '../lib/healthcare-pathways.ts';

test('review-only question drafts have valid pathways, sources, and unambiguous answers', async () => {
  const content = JSON.parse(await readFile(new URL('../content/review/group1-practice-drafts.json', import.meta.url), 'utf8'));
  assert.equal(content.status, 'draft-awaiting-qualified-review');
  const seen = new Set();
  for (const bank of content.banks) {
    assert.ok(healthcarePathways.some(path => path.label === bank.pathway), bank.pathway);
    assert.equal(new URL(bank.outline).protocol, 'https:');
    assert.match(bank.outline_checked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(bank.questions.length > 0);
    for (const item of bank.questions) {
      assert.ok(item.topic && item.question && item.explanation);
      assert.equal(new Set(item.choices).size, item.choices.length);
      assert.equal(item.choices.length, 4);
      assert.equal(item.choices.filter(choice => choice === item.answer).length, 1);
      assert.ok(!seen.has(item.question), item.question);
      seen.add(item.question);
    }
  }
});
