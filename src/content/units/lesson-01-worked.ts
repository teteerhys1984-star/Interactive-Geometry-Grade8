import type { ContentBlock } from '../schema';
import { studentSolutionCard } from './branch-solutions';
import type { WorkedSolution } from './branch-solutions';
import { unit01QuestionOneWorked, unit01QuestionTwoWorked } from './lesson-05-unit-exercises';
import { lesson06Exercises } from './lesson-06-unit-exercises-continuation';
import { lesson07Exercises } from './lesson-07-unit-exercises-final';

/**
 * ============================================================================
 *  تمارين الوحدة الأولى — سجلّ الحلول الموحّد (الأسئلة 1–28)
 * ============================================================================
 *
 *  الدروس الثلاثة (`lesson-05` للأسئلة 1–2، `lesson-06` للأسئلة 3–15،
 *  `lesson-07` للأسئلة 16–28) كُتبت في الأصل بمستويات تفصيل مختلفة: بطاقة
 *  سؤال كاملة في 5 و7، وتحليل مطبوع لكل فقرة في 5. هذا الملف يجمعها في
 *  سجلّ واحد برقم السؤال، فلا يعرف القارئ — ولا الاختبار — فرقاً بين درس
 *  ودرس، ويصل التلميذ إلى الحلّ نفسه في كل الأسئلة الثمانية والعشرين.
 *
 *  السؤال 1 و2 يُستوردان من `lesson-05` نفسه (المصدر الوحيد لسجلهما) كي لا
 *  توجد نسختان تختلفان بعد اليوم.
 * ============================================================================
 */

/** الحلّ المشروح لكل سؤال مطبوع في تمارين الوحدة الأولى. */
export const U1_WORKED: Record<number, WorkedSolution> = {
  1: unit01QuestionOneWorked,
  2: unit01QuestionTwoWorked,
};

// 3–15: سجلّات `lesson-06` تحمل فروعاً مطبوعة كاملة (BranchSolution) لكل فقرة.
for (const exercise of lesson06Exercises) {
  U1_WORKED[exercise.number] = {
    rule: exercise.rule,
    why: exercise.why,
    branches: exercise.branches,
    result: exercise.result,
    verify: exercise.verify,
    warning: exercise.warning,
  };
}

// 16–28: سجلّات `lesson-07` استدلالية (خطوات مرتّبة، بلا تقسيم فروع)، فتُعرض
// فرعاً واحداً يحمل عنوان المطلوب، مع بقاء النتيجة والتحقق والخطأ الشائع.
for (const exercise of lesson07Exercises) {
  U1_WORKED[exercise.number] = {
    rule: exercise.rule,
    why: exercise.why,
    branches: [
      {
        label: 'الحلّ',
        aim: exercise.required,
        rule: exercise.rule,
        why: exercise.why,
        steps: exercise.steps,
        result: exercise.result,
        verify: exercise.verify,
        warning: exercise.warning,
      },
    ],
    result: exercise.result,
    verify: exercise.verify,
    warning: exercise.warning,
  };
}

/** أرقام الأسئلة المطبوعة، مرتّبة. */
export const U1_QUESTION_NUMBERS: number[] = Object.keys(U1_WORKED)
  .map(Number)
  .sort((a, b) => a - b);

/** بطاقة التلميذ لسؤال مطبوع في الوحدة الأولى. */
export function u1StudentSolution(number: number): ContentBlock | null {
  const worked = U1_WORKED[number];
  return worked ? studentSolutionCard(worked) : null;
}

/** رقم السؤال من معرّف خطوة (`exercise-q7` و`q7-…`). */
export function u1QuestionNumber(stepId: string): number | null {
  const match = /(?:^|-)q(\d+)(?:-|$)/.exec(stepId);
  if (!match) return null;
  const number = Number(match[1]);
  return U1_WORKED[number] ? number : null;
}
