import type { LessonInput } from '../schema';
import { lesson17Steps } from './lesson-17-steps';
import { L17_DERIVED_SOLUTIONS, L17_TEACHER_NOTES } from './lesson-17-teacher';
import { L17_LESSON_TITLE, L17_SOURCE_PAGE } from './lesson-17-questions';

/**
 * ============================================================================
 *  الوحدة الثالثة — «تمارين الوحدة الثالثة»
 * ============================================================================
 *
 *  The exercise set of Unit 3, reproduced from the supplied scans:
 *
 *    lesson-17-questions.ts          the printed text of every question
 *    lesson-17-figures.ts            the nine figures the pages print
 *    lesson-17-steps.ts              one source step per printed question
 *    lesson-17-teacher.ts            derived solutions + the editorial ledger
 *    lesson-17-solution-figures.ts   the solution-only figures
 *
 *  Rules this lesson follows:
 *
 *    • one `origin: 'source'` step per printed main question, in printed order;
 *    • every student-facing word is a word the book prints (plus the step
 *      labels) — no solution, no answer key, no assessment, no commentary
 *      inside the exercise cards;
 *    • the printed number 8 is absent from the source and stays absent here:
 *      the sequence is 1–7 then 9–29, with no placeholder and no renumbering;
 *    • the printed student solution of Q19 and its red corrector notes are
 *      source text (they are the object of the task) and stay in the student
 *      view; only the corrected proof lives in the Teacher Area;
 *    • the set carries no `assessment` and no `notebook` step: the pages print
 *      neither, and unit exercise sets are excluded from the Student Notebook.
 *
 *  THE ORDER OF THE SET
 *  ----------------------------------------------------------------------------
 *  Q1–Q7, then Q9–Q29 (28 source steps), following the printed sequence exactly.
 *
 *  The supplied pages carry no printed page numbers, so the exercises are
 *  cited by their scan («صور المصدر (الوحدة الثالثة) — السؤال N») and never by
 *  an invented textbook page.
 * ============================================================================
 */

export const lesson17: LessonInput = {
  id: 'lesson-17-unit-three-exercises',
  title: L17_LESSON_TITLE,
  source: { page: L17_SOURCE_PAGE, locator: 'تمارين الوحدة الثالثة' },
  steps: lesson17Steps,
  teacherResources: {
    textbookSolutions: L17_DERIVED_SOLUTIONS,
    notes: L17_TEACHER_NOTES,
  },
  estimatedMinutes: 120,
};
