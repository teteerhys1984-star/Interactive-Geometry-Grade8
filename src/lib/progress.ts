/**
 * ============================================================================
 *  LEARNER PROGRESS — localStorage only
 * ============================================================================
 *
 *  This is a static GitHub Pages application: there is no backend, no database
 *  and no user account. Progress lives in the visitor's own browser and is
 *  neither synced nor authoritative. Clearing site data resets it.
 * ============================================================================
 */

const STORAGE_KEY = 'geometry-g8:progress:v1';

export interface LessonProgress {
  /** Ids of steps the learner has viewed. */
  completedStepIds: string[];
  /** Whether the learner reached the completion screen. */
  completed: boolean;
  /** Epoch milliseconds of the last interaction. */
  updatedAt: number;
}

export interface ProgressState {
  lessons: Record<string, LessonProgress>;
  /** Assessment id → best score percentage (0-100). */
  assessmentScores: Record<string, number>;
}

const emptyState: ProgressState = { lessons: {}, assessmentScores: {} };

function safeParse(raw: string | null): ProgressState {
  if (!raw) return { ...emptyState };
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      lessons: parsed.lessons ?? {},
      assessmentScores: parsed.assessmentScores ?? {},
    };
  } catch {
    return { ...emptyState };
  }
}

export function loadProgress(): ProgressState {
  if (typeof localStorage === 'undefined') return { ...emptyState };
  return safeParse(localStorage.getItem(STORAGE_KEY));
}

export function saveProgress(state: ProgressState): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* Quota or private-mode failures are non-fatal for a learning app. */
  }
}

export function markStepViewed(lessonId: string, stepId: string): ProgressState {
  const state = loadProgress();
  const current: LessonProgress = state.lessons[lessonId] ?? {
    completedStepIds: [],
    completed: false,
    updatedAt: Date.now(),
  };
  if (!current.completedStepIds.includes(stepId)) {
    current.completedStepIds = [...current.completedStepIds, stepId];
  }
  current.updatedAt = Date.now();
  const next: ProgressState = { ...state, lessons: { ...state.lessons, [lessonId]: current } };
  saveProgress(next);
  return next;
}

export function markLessonCompleted(lessonId: string): ProgressState {
  const state = loadProgress();
  const current: LessonProgress = state.lessons[lessonId] ?? {
    completedStepIds: [],
    completed: false,
    updatedAt: Date.now(),
  };
  const next: ProgressState = {
    ...state,
    lessons: {
      ...state.lessons,
      [lessonId]: { ...current, completed: true, updatedAt: Date.now() },
    },
  };
  saveProgress(next);
  return next;
}

export function recordAssessmentScore(assessmentId: string, score: number): ProgressState {
  const state = loadProgress();
  const best = Math.max(state.assessmentScores[assessmentId] ?? 0, score);
  const next: ProgressState = {
    ...state,
    assessmentScores: { ...state.assessmentScores, [assessmentId]: best },
  };
  saveProgress(next);
  return next;
}

export function resetProgress(): ProgressState {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_KEY);
  return { ...emptyState };
}

export function isLessonCompleted(state: ProgressState, lessonId: string): boolean {
  return state.lessons[lessonId]?.completed ?? false;
}

/**
 * ============================================================================
 *  BACKUP FILE — export / import (P3-10)
 * ============================================================================
 *
 *  Progress is per-browser, so moving it between machines (or keeping a copy
 *  before clearing site data) needs a plain file. The backup is a self
 *  describing JSON envelope: it names the course and the format version, so a
 *  future format can refuse an old file loudly instead of corrupting the
 *  stored state.
 */
export const BACKUP_FORMAT = 'geometry-g8/progress';
export const BACKUP_VERSION = 1;

export interface ProgressBackup {
  format: typeof BACKUP_FORMAT;
  version: number;
  exportedAt: string;
  state: ProgressState;
}

/** A downloadable backup of the current browser's progress. */
export function exportProgress(now: Date = new Date()): string {
  const backup: ProgressBackup = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: now.toISOString(),
    state: loadProgress(),
  };
  return `${JSON.stringify(backup, null, 2)}\n`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Accepts only well-typed lesson entries; anything else is dropped, not trusted. */
function sanitizeState(raw: unknown): ProgressState {
  if (!isRecord(raw)) return { ...emptyState };
  const lessons: Record<string, LessonProgress> = {};
  if (isRecord(raw.lessons)) {
    for (const [lessonId, entry] of Object.entries(raw.lessons)) {
      if (!isRecord(entry)) continue;
      const stepIds = Array.isArray(entry.completedStepIds)
        ? entry.completedStepIds.filter((id): id is string => typeof id === 'string')
        : [];
      lessons[lessonId] = {
        completedStepIds: [...new Set(stepIds)],
        completed: entry.completed === true,
        updatedAt: typeof entry.updatedAt === 'number' ? entry.updatedAt : Date.now(),
      };
    }
  }
  const assessmentScores: Record<string, number> = {};
  if (isRecord(raw.assessmentScores)) {
    for (const [assessmentId, score] of Object.entries(raw.assessmentScores)) {
      if (typeof score !== 'number' || !Number.isFinite(score)) continue;
      assessmentScores[assessmentId] = Math.min(100, Math.max(0, Math.round(score)));
    }
  }
  return { lessons, assessmentScores };
}

export type ImportResult = { ok: true; state: ProgressState } | { ok: false; error: string };

/**
 * Restores progress from a backup file. The stored state is replaced only when
 * the whole file is valid; a malformed file leaves the current progress alone.
 */
export function importProgress(raw: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, error: 'الملف ليس JSON صالحاً.' };
  }
  if (!isRecord(parsed) || parsed.format !== BACKUP_FORMAT) {
    return { ok: false, error: 'الملف ليس نسخة احتياطية من تقدّم هذه المنصة.' };
  }
  if (parsed.version !== BACKUP_VERSION) {
    return { ok: false, error: `إصدار غير مدعوم (${String(parsed.version)}).` };
  }
  const state = sanitizeState(parsed.state);
  saveProgress(state);
  return { ok: true, state };
}
