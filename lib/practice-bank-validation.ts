export type PracticeQuestionDraft = {
  topic: string;
  question: string;
  choices: string[];
  answer: string;
  explanation: string;
};

/** Structural readiness only; does not establish clinical accuracy or originality. */
export function validatePracticeBank(questions: PracticeQuestionDraft[]) {
  const problems: string[] = [];
  if (questions.length !== 100) problems.push('A complete pathway bank requires 100 questions.');
  const seen = new Set<string>();
  questions.forEach((item, index) => {
    const label = `Question ${index + 1}`;
    const key = item.question?.trim().replace(/\s+/g, ' ').toLowerCase();
    if (!key || !item.topic?.trim() || !item.explanation?.trim()) problems.push(`${label} is missing required text.`);
    if (key && seen.has(key)) problems.push(`${label} duplicates another question.`);
    if (key) seen.add(key);
    const choices = Array.isArray(item.choices) ? item.choices : [];
    const normalized = choices.map(choice => typeof choice === 'string' ? choice.trim().toLowerCase() : '');
    if (choices.length !== 4 || normalized.some(choice => !choice) || new Set(normalized).size !== 4 || choices.filter(choice => choice === item.answer).length !== 1) {
      problems.push(`${label} must have four distinct choices and one matching answer.`);
    }
  });
  return problems;
}
