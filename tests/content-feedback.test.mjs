import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contentFeedbackLink, learningFeedbackLink } from '../lib/content-feedback.ts';

test('feedback email identifies the question without adding account information', () => {
  const url = new URL(contentFeedbackLink('Medical Assistant', 'Practice & review', 'What is 2 + 2?'));
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, 'Medpath.space@gmail.com');
  assert.match(url.searchParams.get('body'), /Practice & review/);
  assert.match(url.searchParams.get('body'), /What is 2 \+ 2\?/);
  assert.match(url.searchParams.get('body'), /Do not include patient/);
  assert.equal(url.searchParams.get('subject'), 'MedPath practice question feedback');
});

test('learning feedback can identify a lesson without requiring user data', () => {
  const link = new URL(learningFeedbackLink('Study Hub lesson', 'Dental Assistant', 'Dental Anatomy'));
  assert.match(link.searchParams.get('body'), /Dental Assistant/);
  assert.match(link.searchParams.get('body'), /Dental Anatomy/);
  assert.match(link.searchParams.get('body'), /Do not include patient/);
});
