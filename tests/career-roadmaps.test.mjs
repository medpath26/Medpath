import { test } from 'node:test';
import assert from 'node:assert/strict';
import { healthcarePathways } from '../lib/healthcare-pathways.ts';
import { careerRoadmaps } from '../lib/career-roadmaps.ts';

test('each pathway has one nonempty career roadmap', () => {
  for (const pathway of healthcarePathways) {
    const roadmaps = careerRoadmaps.filter(item => item.title === pathway.label);
    assert.equal(roadmaps.length, 1, pathway.label);
    assert.ok(roadmaps[0].steps.length > 0, pathway.label);
    assert.ok(roadmaps[0].specialties.length > 0, pathway.label);
  }
});
