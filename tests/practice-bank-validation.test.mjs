import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validatePracticeBank } from '../lib/practice-bank-validation.ts';

const question = index => ({ topic: 'Review', question: `Question ${index}`, choices: ['A', 'B', 'C', 'D'], answer: 'A', explanation: 'Explanation' });

test('a structurally complete bank requires 100 distinct answerable questions', () => {
  assert.deepEqual(validatePracticeBank(Array.from({ length: 100 }, (_, i) => question(i))), []);
  assert.ok(validatePracticeBank([question(1)]).some(error => error.includes('100 questions')));
  const duplicates = Array.from({ length: 100 }, (_, i) => question(i));
  duplicates[1] = { ...question(0), choices: ['A', 'a', 'C', 'D'] };
  assert.ok(validatePracticeBank(duplicates).some(error => error.includes('duplicates')));
  assert.ok(validatePracticeBank(duplicates).some(error => error.includes('four distinct choices')));
});
