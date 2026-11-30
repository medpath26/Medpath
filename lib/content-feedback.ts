/** Opens the learner's email app; never sends a message or includes account data. */
export function contentFeedbackLink(pathway: string, exam: string, question: string) {
  const params = new URLSearchParams({
    subject: 'MedPath practice question feedback',
    body: `Pathway: ${pathway}\nPractice bank: ${exam}\nQuestion: ${question}\n\nPlease describe the issue and any suggested correction. Do not include patient or sensitive personal information.`
  });
  return `mailto:Medpath.space@gmail.com?${params.toString()}`;
}
