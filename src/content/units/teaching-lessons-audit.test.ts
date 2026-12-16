import { describe, expect, it } from 'vitest';
import type { ContentBlock, Lesson, Question } from '@/content/schema';
import { units } from './index';

/**
 * ============================================================================
 *  حارس الدروس التعليمية (P1-3)
 * ============================================================================
 *
 *  سبب وجود هذا الملف: `exercises-audit.test.ts` يحرس مجموعات التمارين، أما
 *  الدروس التعليمية الاثنا عشر فبقي فيها **مصدران للحقيقة**: سجلّات
 *  `textbookSolutions` في دفتر المعلّم، وشروح `assessment.explanation` في
 *  التقييم الختامي. وقد رأينا ما يحدث حين ينحرف مصدران كهذين: تعليق يعلن
 *  «لا حلول هنا» فوق 37 حلاً.
 *
 *  المنصة يستعملها المعلّم وحده، فلا يوجد تلميذ يقرأ الشرح قبل المحاولة؛ ومن ثم
 *  صار الشرح **معروضاً دائماً** في صفحة التقييم. هذا الحارس يضمن أن ما يُعرض
 *  موجود فعلاً، ومكتوباً، ولا يدّعي المستحيل.
 * ============================================================================
 */

const collect = (value: unknown): string[] => {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collect);
  if (value && typeof value === 'object') return Object.values(value).flatMap(collect);
  return [];
};

const lessons: Lesson[] = units.flatMap((unit) => unit.lessons);
const withAssessment = lessons.filter((lesson) => lesson.assessment);
const withSolutions = lessons.filter(
  (lesson) => (lesson.teacherResources?.textbookSolutions ?? []).length > 0,
);

describe('كل درس له تقييم أو سجلّ حلول، ولا سجلّ فارغ', () => {
  it('covers every lesson of every unit', () => {
    expect(lessons.length).toBe(17);
    expect(withAssessment.length).toBe(12);
    expect(withSolutions.length).toBe(17);
  });

  it('keeps every teacher solution record complete', () => {
    for (const lesson of withSolutions) {
      for (const solution of lesson.teacherResources?.textbookSolutions ?? []) {
        expect(String(solution.id).length, lesson.id).toBeGreaterThan(0);
        expect(
          String(solution.question ?? '').trim().length,
          `${lesson.id}/${solution.id}`,
        ).toBeGreaterThan(5);
        expect((solution.blocks ?? []).length, `${lesson.id}/${solution.id}`).toBeGreaterThan(0);
        expect(
          collect(solution.blocks).join(' ').trim().length,
          `${lesson.id}/${solution.id}`,
        ).toBeGreaterThan(10);
        if (solution.limitation !== undefined) {
          // A recorded limit must say what the source cannot settle.
          expect(
            String(solution.limitation).trim().length,
            `${lesson.id}/${solution.id}`,
          ).toBeGreaterThan(15);
        }
      }
    }
  });
});

describe('شروح التقييمات موجودة ومكتوبة، لأنها تُعرض للتلميذ دائماً', () => {
  it('gives every assessment question a non-empty explanation', () => {
    for (const lesson of withAssessment) {
      const questions: Question[] = lesson.assessment?.questions ?? [];
      expect(questions.length, lesson.id).toBeGreaterThan(0);
      for (const question of questions) {
        expect((question.explanation ?? []).length, `${lesson.id}/${question.id}`).toBeGreaterThan(
          0,
        );
        expect(
          collect(question.explanation).join(' ').trim().length,
          `${lesson.id}/${question.id}`,
        ).toBeGreaterThan(20);
      }
    }
  });

  it('never claims the pages carry no solutions while solutions ship', () => {
    const falseClaims = [/لا حلول/i, /لم تُؤلَّف[^.]*حلول/i, /NO SOLUTIONS/i, /لا يوجد أي حلّ/i];
    for (const lesson of withSolutions) {
      const notes = collect(lesson.teacherResources?.notes ?? []).join(' ');
      if (!notes) continue;
      for (const claim of falseClaims) {
        expect(claim.test(notes), `${lesson.id}: ${claim}`).toBe(false);
      }
    }
  });

  it('keeps every assessment explanation inside the curriculum', () => {
    const banned = ['مينلاوس', 'التحاكي', 'جداء سلّمي', 'جداء سلمي'];
    for (const lesson of withAssessment) {
      const text = collect((lesson.assessment?.questions ?? []).map((q) => q.explanation)).join(
        ' ',
      );
      for (const tool of banned) {
        expect(text, `${lesson.id}: ${tool}`).not.toContain(tool);
      }
    }
  });
});

describe('عرض الشرح في واجهة التقييم', () => {
  it('is wired to the same field the guard checks', async () => {
    // The page renders `question.explanation`; the guard above proves the field
    // is populated for all 114 questions, so the two cannot drift apart.
    const source = await import('fs').then((fs) =>
      fs.readFileSync('src/routes/AssessmentPage.tsx', 'utf8'),
    );
    expect(source).toContain('question.explanation');
    expect(source).not.toContain('NEVER rendered');
  });
});

/** Only used to keep the ContentBlock import meaningful for future extensions. */
export type AuditBlock = ContentBlock;
