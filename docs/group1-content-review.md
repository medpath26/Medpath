# Group 1 content provenance and review

The exam provider links in `lib/exam-resources.ts` are references for identifying relevant study areas. They are not licenses to reproduce outlines, exam questions, figures, or other proprietary content. Do not copy, reconstruct, or solicit confidential exam questions. Write new prompts, choices, and explanations independently, and do not imply endorsement or affiliation.

## Review status

- `content/review/practice-banks/` contains one review file per registered pathway. Each of the 25 files contains 100 four-choice draft items with an answer and rationale. The prior 60 review-only items are retained in their corresponding banks.
- The new drafts use 20 original case topics per pathway, with related items that ask learners to choose a response, support a decision, identify a concept, match a supporting observation, or correct a misconception. Treat related items as variants of the same case when reviewing breadth or assembling an assessment. Bank references are starting points for topic and terminology review.
- The app does not import the review banks. Qualified clinical and intellectual-property review is required before a separate learner-facing integration. Automated checks cover count, pathway mapping, wording duplication, and answer structure. Reviewers still need to assess whether each item has one defensible best answer and whether alternatives are plausible and meaningfully different.
- The existing TS-C, CST, Medical Assistant, and Sterile Processing banks in `components/MedPathComponents.tsx` predate this review. Their authorship and source history have not been established. Do not describe those banks as verified original until a question-by-question provenance and similarity review is complete. Some commonplace safety scenarios resemble material found elsewhere; that alone does not establish copying.
- The existing pathway lessons, flashcards, terminology, and other learning material also require a separate provenance and accuracy audit before any claim that all MedPath content is original. This document does not certify them.

For every bank, record the author, date, public source links used only for concepts, an independent wording review, and qualified reviewer approval. Check source terms before reproducing anything, keep citations where appropriate, and resolve uncertain provenance with replacement or permission. Exam names identify study targets only; the app is not represented as endorsed by credential owners. Retain the draft PR and launch restrictions until review is complete.

For each case topic, review the stem, all four choices, the keyed answer, and the rationale together. Confirm current clinical and scope-of-practice guidance, check for a second defensible answer, and check whether a related variant gives away the answer. Review the completed bank against the intended study scope before approving it for learners.

## Search findings (2026-11-30)

This is a preliminary screen, not a clearance or comprehensive plagiarism search. Search engines may omit sources or ignore quotation marks. Similar facts and standard terminology do not by themselves establish copying or infringement; dates, complete wording, choices, provenance, and rights require independent review.

- The surgical bank asks about a tear in a sterile wrapper. Similar scenarios appear in [this sterile-processing question](https://www.preppass.org/en/sterile-processing/practice/browse?page=2) and [this surgical-technology example](https://www.docsity.com/en/docs/cst-exam-20262027-200-practice-qanda-with-detailed-rationales-or-nbstsa-certified-surgical/20097058/). These results do not establish that either is the source. Mark the item for original replacement and clinical review.
- The short question about the purpose of a surgical time-out resembles wording on [this flashcard page](https://quizlet.com/1208086112/care-of-the-surgical-patient-flash-cards/). This common short question is not evidence of copying. Mark for review alongside its answer choices and explanation.
- The reviewed drafts include a symptom-history question involving intermittent dizziness. A [different question with a similar opening](https://www.studocu.com/en-us/quiz/nr-509-midterm-clinical-assessment-quiz/13727007) appeared in search results. The questions and choices are not identical; mark the draft for independent review.
- Sampled flashcard and lesson phrases produced results discussing the same general concepts, but the searches do not establish the origin of the content. Continue review of all material, including complete questions, answer choices and explanations.
- Git history shows the two older surgical questions present by commit `279ecc5` (2026-07-09), but that refactor does not identify the original writer or source. Do not infer that a later-dated web result was copied from MedPath or vice versa.

Next: inventory every item with its source history; conduct phrase and contextual comparisons against accessible sources; independently replace material with uncertain provenance or obtain permission; and retain a record of human clinical and IP review. Check provider terms and do not reproduce or reconstruct actual exam questions. Keep educational drafts out of learner-facing banks until reviewed.
