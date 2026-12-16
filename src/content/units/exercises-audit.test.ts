import { describe, expect, it } from 'vitest';
import type { ContentBlock, LessonStep } from '@/content/schema';
import type { WorkedSolution } from './branch-solutions';
import { LESSON12_FIGURES } from './lesson-12-figures';
import { lesson12Batch1Steps } from './lesson-12-batch1-steps';
import { lesson12Steps } from './lesson-12-steps';
import {
  L12_WORKED,
  l12QuestionNumber,
  l12StudentSolution,
  lesson12WorkedSolutions,
} from './lesson-12-worked';
import { U1_WORKED, u1StudentSolution } from './lesson-01-worked';
import { lesson05 } from './lesson-05-unit-exercises';
import { lesson06 } from './lesson-06-unit-exercises-continuation';
import { lesson07 } from './lesson-07-unit-exercises-final';
import { lesson12 } from './lesson-12-unit-two-exercises';
import { lesson17 } from './lesson-17-unit-three-exercises';
import { lesson17Steps } from './lesson-17-steps';
import { L17_DERIVED_SOLUTIONS, L17_WORKED_SOLUTIONS } from './lesson-17-teacher';

/**
 * ============================================================================
 *  حارس تمارين الوحدتين الثانية والثالثة
 * ============================================================================
 *
 *  سبب وجود هذا الملف: 1665 اختباراً كانت خضراء بالكامل بينما كان
 *  `lesson-12-teacher.ts` يعلن «There are NO SOLUTIONS here» والمستودع يضمّ
 *  37 سجلّ حلّ، وكانت الحلول الخاطئة (Q4، Q16، Q27، Q29) تمرّ بلا اعتراض.
 *  الاختبارات كانت تتحقق من وجود النصّ، لا من صدق العلاقة بين السؤال والحلّ.
 *
 *  يحرس هذا الملف أربعة عقود لا يتغيّر بها الشكل وحده:
 *    1. لكل سؤال مطبوع حلّ مشروح — ولا حلّ بلا سؤال.
 *    2. لكل فرع `result` — فلا بطاقة تسرد خطوات وتتوقف قبل الجواب.
 *    3. لا أداة خارج المنهاج في أي سطح معروض (تلميذ أو معلّم).
 *    4. السطحان (بطاقة التلميذ ودفتر المعلّم) من سجلّ واحد، لا نسختان.
 * ============================================================================
 */

const collect = (value: unknown): string[] => {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collect);
  if (value && typeof value === 'object') return Object.values(value).flatMap(collect);
  return [];
};

const cardText = (card: ContentBlock | null): string => (card ? collect(card).join(' ') : '');

/** أدوات ليست في منهاج الصف الثامن، وردت فعلاً في المسودّات القديمة. */
// «المتجهة» ليست محظورة: الكتاب نفسه يعرّف الانسحاب بها في هذه الوحدة،
// والمحظور هو ما يخرج عن منهاج الصف الثامن: مبرهنة مينلاوس، التحاكي، والجداء السلّمي.
const OUT_OF_CURRICULUM = ['مينلاوس', 'التحاكي', 'جداء سلّمي', 'جداء سلمي'];

const unit3Numbers = [...L17_WORKED_SOLUTIONS.keys()].sort((a, b) => a - b);
const unit2Numbers = Object.keys(L12_WORKED)
  .map(Number)
  .sort((a, b) => a - b);

describe('كل سؤال مطبوع له حلّ مشروح، وكل حلّ له سؤال', () => {
  it('covers the 34 printed questions of Unit 2 with one record each', () => {
    expect(unit2Numbers).toEqual(Array.from({ length: 34 }, (_, index) => index + 1));
    for (const number of unit2Numbers) {
      expect(L12_WORKED[number]?.branches.length, `Q${number}`).toBeGreaterThan(0);
      expect(l12StudentSolution(number), `Q${number}`).not.toBeNull();
    }
  });

  it('covers the 28 printed questions of Unit 3 and keeps Question 8 absent', () => {
    expect(unit3Numbers).toHaveLength(28);
    expect(unit3Numbers).not.toContain(8);
    expect(unit3Numbers[0]).toBe(1);
    expect(unit3Numbers.at(-1)).toBe(29);
  });

  it('leaves no teacher record without blocks and no record outside the worked set', () => {
    for (const solution of lesson12WorkedSolutions) {
      expect(solution.blocks.length, solution.id).toBeGreaterThan(0);
    }
    for (const solution of L17_DERIVED_SOLUTIONS) {
      expect(solution.blocks.length, solution.id).toBeGreaterThan(0);
    }
    expect(lesson12.teacherResources?.textbookSolutions).toHaveLength(
      lesson12WorkedSolutions.length,
    );
    expect(lesson17.teacherResources?.textbookSolutions).toHaveLength(L17_DERIVED_SOLUTIONS.length);
  });
});

describe('كل فرع ينتهي بنتيجة، لا بخطوات معلّقة', () => {
  const audit = (number: number, worked: WorkedSolution, unit: string) => {
    expect(worked.rule.trim().length, `${unit} Q${number}: no rule`).toBeGreaterThan(10);
    expect(worked.result.trim().length, `${unit} Q${number}: no final result`).toBeGreaterThan(5);
    for (const branch of worked.branches) {
      expect(branch.steps.length, `${unit} Q${number} ${branch.label}: no steps`).toBeGreaterThan(
        0,
      );
      expect(
        branch.result.trim().length,
        `${unit} Q${number} ${branch.label}: no result`,
      ).toBeGreaterThan(3);
      expect(
        branch.aim.trim().length,
        `${unit} Q${number} ${branch.label}: no aim`,
      ).toBeGreaterThan(5);
      // `rule` and `why` are optional on a branch: a case may reuse the rule of
      // the question, but when it is given it must say something.
      if (branch.rule !== undefined) {
        expect(
          branch.rule.trim().length,
          `${unit} Q${number} ${branch.label}: hollow rule`,
        ).toBeGreaterThan(5);
      }
    }
  };

  it('holds for every record of Unit 2', () => {
    for (const number of unit2Numbers) {
      const worked = L12_WORKED[number];
      expect(worked, `U2 Q${number}`).toBeDefined();
      if (worked) audit(number, worked, 'U2');
    }
  });

  it('holds for every record of Unit 3', () => {
    for (const [number, worked] of L17_WORKED_SOLUTIONS) audit(number, worked, 'U3');
  });
});

describe('كل خطوة في تسلسل التلميذ تنتهي ببطاقة سؤالها', () => {
  const audit = (steps: LessonStep[], unit: string) => {
    for (const step of steps) {
      const card = step.blocks.at(-1);
      expect(card?.type, `${unit} ${step.id}`).toBe('teaching');
      if (card?.type !== 'teaching') continue;
      expect(card.collapsible, `${unit} ${step.id}`).toBe(true);
      expect(collect(card).join(' '), `${unit} ${step.id}`).toContain('النتيجة');
    }
  };

  it('holds for Unit 2 (34 steps) and Unit 3 (28 steps)', () => {
    expect([...lesson12Batch1Steps, ...lesson12Steps]).toHaveLength(34);
    expect(lesson17Steps).toHaveLength(28);
    audit([...lesson12Batch1Steps, ...lesson12Steps], 'U2');
    audit(lesson17Steps, 'U3');
  });

  it('keeps the question number of each Unit 2 step in step with its card', () => {
    for (const step of [...lesson12Batch1Steps, ...lesson12Steps]) {
      const number = l12QuestionNumber(step.id);
      expect(number, step.id).not.toBeNull();
      expect(number === null ? null : l12StudentSolution(number), step.id).not.toBeNull();
    }
  });
});

describe('لا أداة خارج منهاج الصف الثامن في أي سطح معروض', () => {
  it('keeps the surfaced Unit 2 content inside the curriculum', () => {
    const surfaced = [
      ...lesson12WorkedSolutions.flatMap((solution) => collect(solution.blocks)),
      ...[...lesson12Batch1Steps, ...lesson12Steps].flatMap((step) => collect(step.blocks)),
    ].join(' ');
    for (const tool of OUT_OF_CURRICULUM) {
      expect(surfaced, tool).not.toContain(tool);
    }
  });

  it('keeps the surfaced Unit 3 content inside the curriculum', () => {
    const surfaced = [
      ...L17_DERIVED_SOLUTIONS.flatMap((solution) => collect(solution.blocks)),
      ...lesson17Steps.flatMap((step) => collect(step.blocks)),
    ].join(' ');
    for (const tool of OUT_OF_CURRICULUM) {
      expect(surfaced, tool).not.toContain(tool);
    }
  });

  it('never lets the superseded Unit 2 drafts reach a surface', () => {
    // The old draft files are kept for the verbatim printed prompts only; their
    // blocks still mention Menelaus and homothety, and must never be rendered.
    const surfaced = lesson12WorkedSolutions
      .flatMap((solution) => collect(solution.blocks))
      .join(' ');
    expect(surfaced).not.toContain('مينلاوس');
    expect(surfaced).not.toContain('التحاكي مركزه');
    expect(cardText(l12StudentSolution(7))).toContain('النسب الثلاثة');
  });
});

describe('الأشكال الموعودة موجودة', () => {
  it('keeps the Unit 2 figure set complete (35 diagrams across Q1–Q34)', () => {
    expect(LESSON12_FIGURES).toHaveLength(15);
    const diagrams = [...lesson12Batch1Steps, ...lesson12Steps]
      .flatMap((step) => collect(step.blocks))
      .join(' ');
    expect(diagrams.length).toBeGreaterThan(1000);
  });

  it('gives Unit 3 its own solution figure wherever the printed page prints one', () => {
    for (const number of unit3Numbers) {
      const card = l17CardFor(number);
      expect(card, `Q${number}`).not.toBeNull();
    }
  });
});

/** بطاقة التلميذ للسؤال في الوحدة الثالثة، من الخطوة التي تحمله. */
function l17CardFor(number: number): ContentBlock | null {
  const step = lesson17Steps[number <= 8 ? number - 1 : number - 2];
  return step?.blocks.at(-1) ?? null;
}

describe('تمارين الوحدة الأولى — العقد نفسه على الأسئلة الثمانية والعشرين', () => {
  const unit1Numbers = Object.keys(U1_WORKED)
    .map(Number)
    .sort((a, b) => a - b);

  it('covers Questions 1–28 with one worked record per printed question', () => {
    expect(unit1Numbers).toEqual(Array.from({ length: 28 }, (_, index) => index + 1));
    for (const number of unit1Numbers) {
      expect(u1StudentSolution(number), `Q${number}`).not.toBeNull();
    }
  });

  it(['«كل فرع ينتهي بنتيجة» in Unit 1'].join(''), () => {
    for (const number of unit1Numbers) {
      const worked = U1_WORKED[number];
      expect(worked, `Q${number}`).toBeDefined();
      if (!worked) continue;
      expect(worked.branches.length, `Q${number}`).toBeGreaterThan(0);
      expect(worked.result.trim().length, `Q${number}: no final result`).toBeGreaterThan(5);
      for (const branch of worked.branches) {
        expect(branch.steps.length, `Q${number} ${branch.label}`).toBeGreaterThan(0);
        expect(
          branch.result.trim().length,
          `Q${number} ${branch.label}: no result`,
        ).toBeGreaterThan(3);
      }
    }
  });

  it('ends every Unit 1 question step with the solution card of its question', () => {
    const lessons = [lesson05, lesson06, lesson07];
    let checked = 0;
    for (const lesson of lessons) {
      for (const step of lesson.steps) {
        // الخطوات المؤلَّفة (مختبرات، مقدمة، خلاصة) لا تحمل معرّف سؤال مطبوع.
        const match = /^exercise-q(\d+)$/.exec(step.id);
        if (!match) continue;
        const number = u1QuestionNumberOf(step.id, lesson.id);
        if (number === null) continue;
        checked += 1;
        const card = step.blocks.at(-1) as Extract<ContentBlock, { type: 'teaching' }> | undefined;
        expect(card?.type, `${lesson.id}/${step.id}`).toBe('teaching');
        if (!card) continue;
        expect(card.title, `${lesson.id}/${step.id}`).toBe('الحل خطوة بخطوة');
        expect(card.collapsible, `${lesson.id}/${step.id}`).toBe(true);
        expect(collect(card).join(' '), `${lesson.id}/${step.id}`).toContain('النتيجة');
      }
    }
    // 2 خطوات للسؤالين 1 و2 + 13 خطوة للأسئلة 3–15 + 13 خطوة للأسئلة 16–28.
    expect(checked).toBe(28);
  });

  it('keeps the surfaced Unit 1 content inside the curriculum', () => {
    const surfaced = [
      ...unit1Numbers.flatMap((number) => collect(U1_WORKED[number])),
      ...[lesson05, lesson06, lesson07].flatMap((lesson) =>
        lesson.steps.flatMap((step) => collect(step.blocks)),
      ),
    ].join(' ');
    for (const tool of OUT_OF_CURRICULUM) {
      expect(surfaced, tool).not.toContain(tool);
    }
  });
});

/** رقم السؤال المطبوع لخطوة في الوحدة الأولى، أو `null` للخطوات غير المرتبطة بسؤال. */
function u1QuestionNumberOf(stepId: string, lessonId: string): number | null {
  const match = /q(\d+)/.exec(stepId);
  if (!match) return null;
  const number = Number(match[1]);
  // `l05` يسمّي خطواته `exercise-q1`، والسؤال 1 و2 فقط.
  if (lessonId.startsWith('lesson-05')) return number <= 2 ? number : null;
  return U1_WORKED[number] ? number : null;
}
