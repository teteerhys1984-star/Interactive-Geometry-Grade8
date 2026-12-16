import { beforeEach, describe, expect, it } from 'vitest';
import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  exportProgress,
  importProgress,
  loadProgress,
  markStepViewed,
  recordAssessmentScore,
  resetProgress,
} from './progress';

/**
 * P3-10: progress is per-browser, so the backup file is the only way to move it
 * between machines. These tests pin the envelope, the round trip and the rule
 * that a bad file never destroys stored progress.
 */
describe('progress backup file', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('wraps the stored progress in a named, versioned envelope', () => {
    markStepViewed('lesson-01', 'l01-step-01-intro');
    recordAssessmentScore('lesson-01-assessment', 80);

    const parsed = JSON.parse(exportProgress(new Date('2026-01-02T03:04:05Z'))) as {
      format: string;
      version: number;
      exportedAt: string;
      state: {
        lessons: Record<string, { completedStepIds: string[] }>;
        assessmentScores: Record<string, number>;
      };
    };

    expect(parsed.format).toBe(BACKUP_FORMAT);
    expect(parsed.version).toBe(BACKUP_VERSION);
    expect(parsed.exportedAt).toBe('2026-01-02T03:04:05.000Z');
    expect(parsed.state.lessons['lesson-01']?.completedStepIds).toEqual(['l01-step-01-intro']);
    expect(parsed.state.assessmentScores).toEqual({ 'lesson-01-assessment': 80 });
  });

  it('round-trips into an empty browser', () => {
    markStepViewed('lesson-02', 'l01-step-01-intro');
    const backup = exportProgress();
    resetProgress();
    expect(loadProgress().lessons).toEqual({});

    expect(importProgress(backup)).toMatchObject({ ok: true });

    expect(loadProgress().lessons['lesson-02']?.completedStepIds).toEqual(['l01-step-01-intro']);
  });

  it('refuses a file that is not JSON and leaves stored progress untouched', () => {
    markStepViewed('lesson-03', 'l01-step-01-intro');
    const result = importProgress('ليس ملفاً');

    expect(result.ok).toBe(false);
    expect(loadProgress().lessons['lesson-03']).toBeDefined();
  });

  it('refuses a foreign or future file instead of guessing', () => {
    markStepViewed('lesson-04', 'l01-step-01-intro');

    expect(importProgress(JSON.stringify({ hello: 'world' })).ok).toBe(false);
    expect(
      importProgress(
        JSON.stringify({ format: BACKUP_FORMAT, version: BACKUP_VERSION + 1, state: {} }),
      ).ok,
    ).toBe(false);
    expect(loadProgress().lessons['lesson-04']).toBeDefined();
  });

  it('drops malformed entries and clamps scores when restoring', () => {
    const result = importProgress(
      JSON.stringify({
        format: BACKUP_FORMAT,
        version: BACKUP_VERSION,
        state: {
          lessons: {
            'lesson-05': { completedStepIds: ['a', 'a', 7], completed: 'yes', updatedAt: 'x' },
            'lesson-06': 'not an object',
          },
          assessmentScores: { good: 87.6, negative: -4, huge: 120, bad: 'eighty' },
        },
      }),
    );

    expect(result.ok).toBe(true);
    const state = loadProgress();
    expect(state.lessons['lesson-05']?.completedStepIds).toEqual(['a']);
    expect(state.lessons['lesson-05']?.completed).toBe(false);
    expect(typeof state.lessons['lesson-05']?.updatedAt).toBe('number');
    expect(state.lessons['lesson-06']).toBeUndefined();
    expect(state.assessmentScores).toEqual({ good: 88, negative: 0, huge: 100 });
  });
});
