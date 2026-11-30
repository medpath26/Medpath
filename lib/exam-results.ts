export type ExamQuestion = { topic: string; answer: string };

/** Allow two minutes per question, keeping the existing 20-minute minimum. */
export function practiceDurationSeconds(questionCount: number) {
  if (!Number.isInteger(questionCount) || questionCount < 1) return 0;
  return Math.max(20, questionCount * 2) * 60;
}

export function calculateTopicResults(questions: ExamQuestion[], answers: Record<number, string>) {
  const groups = new Map<string, { total: number; correct: number }>();
  questions.forEach((question, index) => {
    const counts = groups.get(question.topic) ?? { total: 0, correct: 0 };
    counts.total += 1;
    if (answers[index] === question.answer) counts.correct += 1;
    groups.set(question.topic, counts);
  });
  return [...groups].map(([topic, counts]) => ({
    topic, total: counts.total, correct: counts.correct,
    percent: Math.round(counts.correct / counts.total * 100)
  }));
}
