import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { allLessons } from '@/content/registry';

/**
 * ============================================================================
 *  STEP-ID STABILITY (P2-7)
 * ============================================================================
 *
 *  Progress is stored per lesson as a list of viewed step ids, and assessment
 *  scores are stored per assessment id. Renaming an id therefore silently
 *  rewrites history: the step looks unvisited and the score disappears. That is
 *  the reason `docs/CONTENT-TEMPLATE.md` says ids are permanent — this test is
 *  what makes the rule enforceable instead of a promise.
 *
 *  When a lesson is genuinely added, extend LESSON_STEP_COUNTS and refresh the
 *  hash. When a lesson's ids change by accident, this test fails first.
 */
const LESSON_STEP_COUNTS: Record<string, number> = {
  'lesson-01-translation-and-properties': 18,
  'lesson-02-image-of-a-point': 19,
  'lesson-03-image-of-a-shape': 23,
  'lesson-04-triangle-congruence': 22,
  'lesson-05-unit-one-exercises': 5,
  'lesson-06-unit-one-exercises-continuation': 13,
  'lesson-07-unit-one-exercises-final': 15,
  'lesson-08-triangle-midpoints': 14,
  'lesson-09-parallel-from-midpoint': 12,
  'lesson-10-parallel-lines-transversals': 12,
  'lesson-11-three-ratios': 15,
  'lesson-12-unit-two-exercises': 34,
  'lesson-13-side-bisector': 16,
  'lesson-14-triangle-altitude': 15,
  'lesson-15-triangle-median': 16,
  'lesson-16-angle-bisector': 11,
  'lesson-17-unit-three-exercises': 28,
};

/** Order-sensitive fingerprint of every lesson id followed by its step ids. */
const STEP_ID_HASH = '90b76f68b7a7b0e4';

describe('progress id stability', () => {
  it('keeps every lesson at its recorded step count', () => {
    const actual = Object.fromEntries(
      allLessons.map((entry) => [entry.lesson.id, entry.lesson.steps.length]),
    );
    expect(actual).toEqual(LESSON_STEP_COUNTS);
  });

  it('holds the exact same step ids as the last released content set', () => {
    const ids = allLessons.flatMap((entry) =>
      entry.lesson.steps.map((step) => `${entry.lesson.id}/${step.id}`),
    );
    const hash = createHash('sha256').update(ids.join('\n')).digest('hex').slice(0, 16);
    expect(hash).toBe(STEP_ID_HASH);
    expect(ids).toHaveLength(288);
  });

  it('never reuses one step id inside the same lesson', () => {
    for (const entry of allLessons) {
      const ids = entry.lesson.steps.map((step) => step.id);
      expect(new Set(ids).size, `${entry.lesson.id} repeats a step id`).toBe(ids.length);
    }
  });
});
