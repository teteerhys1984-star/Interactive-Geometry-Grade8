import { describe, expect, it } from 'vitest';
import type { ContentBlock, DiagramSpec } from '../schema';
import { allLessons, getLesson } from '../registry';
import { lesson17 } from './lesson-17-unit-three-exercises';
import { lesson17Steps } from './lesson-17-steps';
import {
  L17_DERIVED_SOLUTIONS,
  L17_TEACHER_NOTES,
  L17_WORKED_SOLUTIONS,
} from './lesson-17-teacher';
import { L17_GIVEN_FIGURES, L17_SCENES } from './lesson-17-figures';
import { L17_SOLUTION_FIGURES } from './lesson-17-solution-figures';
import { L17_SOURCE_PAGE } from './lesson-17-questions';

/**
 * ============================================================================
 *  الوحدة الثالثة — «تمارين الوحدة الثالثة» · COVERAGE
 * ============================================================================
 *
 *  الفحوص هنا تحرس عقدين:
 *
 *    1. النصّ المطبوع: التسلسل، وفجوة السؤال 8، والهيكل الأب/الابن، والأشكال
 *       المطبوعة التسعة في مواضعها.
 *    2. الحلّ المشروح: لكل سؤال بطاقة «الحل خطوة بخطوة» ظاهرة للتلميذ، ولكل
 *       فقرة مطبوعة فرع مستقل، ولا فرع بلا نتيجة، ولا حدّ في المعطيات يُخفى.
 *
 *  القاعدة التي كانت في النسخة السابقة — «لا تظهر أي إجابة في خطوة تلميذ» —
 *  استُبدلت بقاعدة الوحدة الأولى: «الحلّ ظاهر بعد المحاولة، ولا يُحذف منه شيء
 *  من النصّ المطبوع».
 * ============================================================================
 */

function collectStrings(block: ContentBlock): string[] {
  switch (block.type) {
    case 'paragraph':
      return [block.text];
    case 'math':
      return [block.latex];
    case 'list':
      return block.items;
    case 'questionGroup':
      return [block.title ?? '', ...block.items.flatMap((item) => [item.label ?? '', item.text])];
    case 'table':
      return [block.title ?? '', ...block.columns, ...block.rows.flat()];
    case 'figure':
      return [block.diagram.alt, block.diagram.caption ?? ''];
    case 'callout':
    case 'teaching':
      return [block.title ?? '', ...block.blocks.flatMap(collectStrings)];
    case 'compare':
      return [block.title ?? '', ...block.columns, ...block.rows.flat()];
    default:
      return [];
  }
}

const strings = (blocks: ContentBlock[]): string[] => blocks.flatMap(collectStrings);

function collectDiagrams(block: ContentBlock): DiagramSpec[] {
  if (block.type === 'figure') return [block.diagram];
  if (block.type === 'callout' || block.type === 'teaching') {
    return block.blocks.flatMap(collectDiagrams);
  }
  return [];
}

const QUESTION_NUMBERS = [
  1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27,
  28, 29,
];

const STEP_IDS = [
  'l17-step-01-one-correct-answer',
  'l17-step-02-agree-or-not',
  'l17-step-03-isosceles-circumcircle',
  'l17-step-04-the-well',
  'l17-step-05-two-right-triangles',
  'l17-step-06-5-6-7-bisectors',
  'l17-step-07-equilateral',
  'l17-step-09-reflections',
  'l17-step-10-outside-the-parallelogram',
  'l17-step-11-two-centroids',
  'l17-step-12-a-point-on-the-base',
  'l17-step-13-four-remarkable-lines',
  'l17-step-14-what-does-o-suggest',
  'l17-step-15-drawing-altitudes',
  'l17-step-16-drawing-bisectors',
  'l17-step-17-using-the-centroid',
  'l17-step-18-reflecting-the-orthocentre',
  'l17-step-19-editing-a-proof',
  'l17-step-20-angle-bisector-in-a-circle',
  'l17-step-21-two-right-angles',
  'l17-step-22-angle-between-altitudes',
  'l17-step-23-drawing-with-the-centroid',
  'l17-step-24-three-equal-ratios',
  'l17-step-25-centroid-and-parallelogram',
  'l17-step-26-medial-triangle',
  'l17-step-27-centroid-and-areas',
  'l17-step-28-common-centroid',
  'l17-step-29-right-triangle-incentre',
];

/** الفقرات المطبوعة لكل سؤال: تسمياتها بترتيب المصدر. */
const PRINTED_PARTS: Record<number, string[]> = {
  1: ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'],
  2: ['①', '②', '③', '④', '⑤', '⑥', '⑦'],
  3: ['①', '②', '③'],
  4: ['الإنشاء', 'تعيين موقع البئر'],
  5: ['تحديد المثلث ومركز تعامده', 'استنتاج التعامد'],
  6: ['إنشاء المثلث', 'إنشاء المنصفات'],
  7: ['①', '②'],
  9: ['①', '②'],
  10: ['1.', '2.', '3.', '4.'],
  11: ['1.', '2.', '3.'],
  12: ['1.', '2.'],
  13: ['•', '•', '•', '•'],
  14: ['1.', '2.'],
  15: ['1.', '2.①', '2.②', '3.'],
  16: ['1.', '2.', '3.', '4.'],
  17: ['①', '②'],
  18: ['①', '②', '③', '④', '⑤'],
  19: ['1.', '2.'],
  20: ['•', '•'],
  21: ['1.', '2.'],
  22: ['1.', '2.', '3.'],
  23: ['الإنشاء', 'الصياغة'],
  24: ['1.', '2.', '3.'],
  25: ['الإنشاء', 'البرهان'],
  26: ['1.', '2.', '3.', '4.', '5.'],
  27: ['1.', '2.', '3.', '4.'],
  28: ['الإنشاء', 'البرهان'],
  29: ['الإنشاء', 'البرهان'],
};

/** بطاقة الحلّ الملحقة بخطوة رقمها `index`. */
function solutionCard(index: number): Extract<ContentBlock, { type: 'teaching' }> {
  const step = lesson17Steps[index]!;
  const card = step.blocks.at(-1);
  expect(card?.type, `step ${index} carries no solution card`).toBe('teaching');
  return card as Extract<ContentBlock, { type: 'teaching' }>;
}

describe('Unit 3 exercise set — registration and printed sequence', () => {
  it('is the fifth and last lesson of Unit 3, registered after lesson 16', () => {
    const unit = getLesson('lesson-16-angle-bisector')!.unit;
    expect(unit.id).toBe('unit-03-remarkable-lines');
    expect(unit.lessons.map((lesson) => lesson.id)).toEqual([
      'lesson-13-side-bisector',
      'lesson-14-triangle-altitude',
      'lesson-15-triangle-median',
      'lesson-16-angle-bisector',
      'lesson-17-unit-three-exercises',
    ]);
    expect(allLessons.at(-1)?.lesson.id).toBe('lesson-17-unit-three-exercises');
  });

  it('registers 28 source steps in printed order, with no step 8', () => {
    expect(lesson17.steps).toHaveLength(28);
    expect(lesson17.steps.every((step) => step.origin === 'source')).toBe(true);
    expect(lesson17.steps.map((step) => step.id)).toEqual(STEP_IDS);
    expect(lesson17Steps.map((step) => step.id)).toEqual(STEP_IDS);
    expect(STEP_IDS.some((id) => id.startsWith('l17-step-08'))).toBe(false);
  });

  it('prints the source question number on every step, and never 8', () => {
    expect(lesson17.steps.map((step) => step.title)).toEqual(
      QUESTION_NUMBERS.map((n) => `السؤال ${n}`),
    );
    expect(lesson17.steps.map((step) => step.kicker)).toEqual(
      QUESTION_NUMBERS.map((n) => `تمارين الوحدة الثالثة — السؤال ${n}`),
    );
    for (const [index, step] of lesson17.steps.entries()) {
      const n = QUESTION_NUMBERS[index];
      expect(step.source?.page).toBe(L17_SOURCE_PAGE);
      expect(step.source?.locator).toBe(`السؤال ${n}`);
    }
    expect(lesson17.steps.some((step) => step.title === 'السؤال 8')).toBe(false);
    expect(lesson17.steps.some((step) => step.kicker?.includes('السؤال 8'))).toBe(false);
  });

  it('does not renumber anything after the gap: 7 is followed by 9', () => {
    const seven = lesson17.steps.findIndex((step) => step.title === 'السؤال 7');
    const nine = lesson17.steps.findIndex((step) => step.title === 'السؤال 9');
    expect(seven).toBeGreaterThanOrEqual(0);
    expect(nine).toBe(seven + 1);
    expect(lesson17.steps.at(-1)?.title).toBe('السؤال 29');
  });

  it('keeps every printed question in the original hierarchy', () => {
    type QuestionGroupBlock = Extract<ContentBlock, { type: 'questionGroup' }>;
    const groupsOf = (index: number): QuestionGroupBlock[] =>
      lesson17Steps[index]!.blocks.filter(
        (block): block is QuestionGroupBlock => block.type === 'questionGroup',
      );

    expect(groupsOf(0).map((group) => group.title)).toEqual([
      '①',
      '②',
      '③',
      '④',
      '⑤',
      '⑥',
      '⑦',
      '⑧',
      '⑨',
    ]);
    expect(groupsOf(1).map((group) => group.title)).toEqual(['①', '②', '③', '④', '⑤', '⑥', '⑦']);
    expect(groupsOf(2)).toHaveLength(1);
    expect(groupsOf(2)[0]!.items).toHaveLength(3);
    expect(groupsOf(13)).toHaveLength(3);
    expect(groupsOf(13)[1]!.items).toHaveLength(2);
    const q13 = groupsOf(11)[0]!;
    expect(q13.items.map((item) => item.label)).toEqual(['•', '•', '•', '•']);
    const q18 = groupsOf(16)[0]!;
    expect(q18.items).toHaveLength(5);
  });

  it('does not create a notebook step or a lesson assessment', () => {
    expect(lesson17.steps.some((step) => step.role === 'notebook')).toBe(false);
    expect(lesson17.steps.some((step) => step.id.includes('notebook'))).toBe(false);
    expect(lesson17.assessment).toBeUndefined();
    expect(lesson17.estimatedMinutes).toBe(120);
  });
});

describe('Unit 3 exercise set — the worked solution behind every question', () => {
  it('carries one solution per printed main question, and none for 8', () => {
    expect(L17_DERIVED_SOLUTIONS).toHaveLength(28);
    const numbers = L17_DERIVED_SOLUTIONS.map((solution) =>
      Number(solution.id.replace('l17-q', '')),
    );
    expect(numbers).toEqual(QUESTION_NUMBERS);
    expect(numbers).not.toContain(8);
    expect(lesson17.teacherResources?.textbookSolutions).toHaveLength(28);
    expect([...L17_WORKED_SOLUTIONS.keys()]).toEqual(QUESTION_NUMBERS);
  });

  it('gives every solution a reference to its own printed question', () => {
    for (const [index, solution] of L17_DERIVED_SOLUTIONS.entries()) {
      const n = QUESTION_NUMBERS[index];
      expect(solution.reference).toBe(`${L17_SOURCE_PAGE} — السؤال ${n}`);
      expect(solution.question.length).toBeGreaterThan(10);
      expect(solution.blocks.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('shows the same worked solution to the student, inside a collapsible card', () => {
    for (const [index, step] of lesson17Steps.entries()) {
      const card = solutionCard(index);
      const n = QUESTION_NUMBERS[index]!;
      expect(card.title).toBe('الحل خطوة بخطوة');
      expect(card.collapsible).toBe(true);
      expect(card.revealLabel).toBe('حاول أولاً، ثم اكشف الحل والتحقق');
      // The card opens with the rule, i.e. with the geometry it applies.
      expect(strings(card.blocks).join(' ')).toContain('القاعدة المستعملة');
      expect(step.title).toBe(`السؤال ${n}`);
    }
  });

  it('answers every printed sub-part with its own branch, in printed order', () => {
    for (const [index] of lesson17Steps.entries()) {
      const card = solutionCard(index);
      const n = QUESTION_NUMBERS[index]!;
      const expected = PRINTED_PARTS[n]!;
      const branchTitles = card.blocks
        .filter(
          (block): block is Extract<ContentBlock, { type: 'callout' }> =>
            block.type === 'callout' && (block.title ?? '').startsWith('الفرع'),
        )
        .map((block) => (block.title ?? '').replace('الفرع ', ''));
      expect(branchTitles, `question ${n}`).toEqual(expected);
    }
  });

  it('gives every branch a result and every question a final answer and a check', () => {
    for (const [index] of lesson17Steps.entries()) {
      const card = solutionCard(index);
      const n = QUESTION_NUMBERS[index]!;
      const branches = card.blocks.filter(
        (block): block is Extract<ContentBlock, { type: 'callout' }> =>
          block.type === 'callout' && (block.title ?? '').startsWith('الفرع'),
      );
      for (const branch of branches) {
        const text = strings([branch]).join(' ');
        expect(text, `question ${n}, branch ${branch.title}`).toContain('النتيجة:');
        // Every branch must state at least one ordered inference.
        expect(branch.blocks.some((block) => block.type === 'list')).toBe(true);
      }
      const cardText = strings(card.blocks).join(' ');
      expect(cardText, `question ${n}`).toContain('النتيجة النهائية');
      expect(cardText, `question ${n}`).toContain('التحقق');
      expect(cardText, `question ${n}`).toContain('خطأ شائع');
    }
  });

  it('leaves no branch without an answer, and no “cannot be solved” left standing', () => {
    const studentText = lesson17Steps.flatMap((step) => strings(step.blocks)).join(' ');
    for (const deadEnd of [
      'لا يمكن حساب',
      'لا يمكن إثبات',
      'لا يمكن إعطاء',
      'غير قابلة للحل',
      'يلزم الشكل المطبوع',
      'لا تُحدَّد',
      'لا تحدّده',
    ]) {
      expect(studentText, `dead end left in the student view: “${deadEnd}”`).not.toContain(deadEnd);
    }
    // The one measured value is stated as a measurement, with its reason.
    const q17 = strings(lesson17Steps[15]!.blocks).join(' ');
    expect(q17).toContain('يُقاس');
    expect(q17).toContain('1.75');
    const solution17 = L17_DERIVED_SOLUTIONS.find((solution) => solution.id === 'l17-q17')!;
    expect(solution17.limitation).toContain('NG');
  });

  it('flags the source limits instead of hiding them', () => {
    const limited = L17_DERIVED_SOLUTIONS.filter((solution) => solution.limitation);
    expect(limited.map((solution) => solution.id)).toEqual(['l17-q17', 'l17-q19']);
    expect(limited[0]!.limitation).toContain('NG');
  });

  it('Q2 ⑦: the student figure and the worked solution tell one and the same story', () => {
    const step = lesson17Steps.find((s) => s.id === 'l17-step-02-agree-or-not')!;
    const figure = step.blocks
      .flatMap(collectDiagrams)
      .find((diagram) => diagram.id === 'fig-u3e-q2-angles')!;
    expect(figure.kind).toBe('constructed');
    if (figure.kind !== 'constructed') return;
    expect(figure.alt).toContain('بلون المعطيات المميز');
    expect(figure.alt).not.toContain('بالأحمر');
    expect(figure.caption ?? '').toContain('إعادة بناء تخطيطية');
    expect(figure.caption ?? '').toContain('20°');
    expect(figure.caption ?? '').toContain('38°');
    expect(figure.source?.note ?? '').toContain('92°');

    const solution = L17_DERIVED_SOLUTIONS.find((s) => s.id === 'l17-q2')!;
    const text = strings(solution.blocks).join(' ');
    expect(text).toContain('⑦');
    expect(text).toContain('20°');
    expect(text).toContain('38°');
    expect(text).toContain('18°');
    expect(text).toContain('ليس منصّف');
    expect(text).toContain('\\neq');
    expect(text).not.toContain('≠');
    expect(solution.limitation).toBeUndefined();

    const allText = [
      ...lesson17Steps.flatMap((s) => strings(s.blocks)),
      ...L17_DERIVED_SOLUTIONS.flatMap((s) => strings(s.blocks)),
    ].join(' ');
    expect(allText).not.toContain('بزوايا متسقة');
    expect(allText).not.toContain('لا يمكن بناء شكل مطابق');
  });

  it('Q1 ⑤ now answers the orthocentre, not the circumcentre', () => {
    const card = solutionCard(0);
    const text = strings(card.blocks).join(' ');
    expect(text).toContain('الجواب ②: خارج المثلث');
    expect(text).not.toContain('الجواب ③: لا يمكن التكهّن');
    // The justification must speak about the orthocentre, not the circumcircle.
    expect(text).toContain('مركز التعامد');
  });

  it('Q15 ② no longer extends (AC) for the altitude from B', () => {
    const card = solutionCard(13);
    const text = strings(card.blocks).join(' ');
    expect(text).toContain('لا نمدّ الضلع $[AC]$');
    expect(text).toContain('القدم داخل القطعة');
  });

  it('Q23 states one single construction, without the contradicting GA = GI step', () => {
    const card = solutionCard(21);
    const text = strings(card.blocks).join(' ');
    expect(text).toContain('$GA = 2\\,GI$');
    expect(text).not.toContain('تحقق $GA = GI$');
  });

  it('keeps the editorial ledger free of a fabricated question 8', () => {
    const notes = strings(L17_TEACHER_NOTES).join(' ');
    expect(notes).toContain('لا وجود لسؤال مطبوع بالرقم 8');
    expect(notes).toContain('الأسئلة 1–7 و 9–29');
    expect(L17_DERIVED_SOLUTIONS.some((solution) => solution.id === 'l17-q8')).toBe(false);
    expect(notes).not.toContain('حلّ السؤال 8');
  });

  it('records the corrections made in this revision', () => {
    const notes = strings(L17_TEACHER_NOTES).join(' ');
    expect(notes).toContain('بطاقة «الحل خطوة بخطوة»');
    expect(notes).toContain('السؤال 1 ⑤');
    expect(notes).toContain('السؤال 15 ②');
    expect(notes).toContain('السؤال 23');
  });
});

describe('Unit 3 exercise set — figures', () => {
  const studentDiagrams = lesson17Steps.flatMap((step) => step.blocks.flatMap(collectDiagrams));
  const solutionDiagrams = L17_SOLUTION_FIGURES.flatMap((figure) => collectDiagrams(figure.block));

  it('keeps the nine printed figures in every student step that needs one', () => {
    expect(L17_GIVEN_FIGURES).toHaveLength(9);
    const printedIds = new Set(
      L17_GIVEN_FIGURES.flatMap((figure) => collectDiagrams(figure.block)).map((d) => d.id),
    );
    for (const id of printedIds) {
      expect(
        studentDiagrams.some((diagram) => diagram.id === id),
        `${id} missing`,
      ).toBe(true);
    }
    expect(printedIds).toEqual(
      new Set([
        'fig-u3e-q1-altitudes',
        'fig-u3e-q1-medians',
        'fig-u3e-q2-angles',
        'fig-u3e-q5-triangle',
        'fig-u3e-q10-parallelogram',
        'fig-u3e-q14-incenter',
        'fig-u3e-q17-medians',
        'fig-u3e-q19-bisectors',
        'fig-u3e-q21-quadrilateral',
      ]),
    );
  });

  it('places all 25 solution figures in the student sequence, beside their own question', () => {
    expect(L17_SOLUTION_FIGURES).toHaveLength(25);
    expect(solutionDiagrams).toHaveLength(25);
    const renderedIds = new Set(studentDiagrams.map((diagram) => diagram.id));
    for (const diagram of solutionDiagrams) {
      expect(renderedIds.has(diagram.id), `${diagram.id} never reaches the student`).toBe(true);
    }
    // A solution figure is either inside the card (default) or, when the printed
    // text points at a figure («انظر إلى الشكل»), just above it — never both.
    const q15 = lesson17Steps[13]!;
    const card = solutionCard(13);
    expect(q15.blocks.flatMap(collectDiagrams).map((diagram) => diagram.id)).toEqual([
      'fig-u3e-s15-altitudes',
    ]);
    expect(collectDiagrams(card)).toHaveLength(0);
  });

  it('every question that needs a construction figure has one', () => {
    // Questions whose answer builds new points: the card must draw them.
    for (const n of [
      3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 15, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29,
    ]) {
      const index = QUESTION_NUMBERS.indexOf(n);
      const card = solutionCard(index);
      const step = lesson17Steps[index]!;
      // الشكل إمّا داخل البطاقة، وإمّا في متن الخطوة حين يحيل إليه النصّ المطبوع.
      const inStep = step.blocks.flatMap(collectDiagrams).length;
      const inCard = collectDiagrams(card).length;
      expect(inCard + inStep, `question ${n} has no figure at all`).toBeGreaterThan(0);
      // ولا يُكرَّر الشكل نفسه على الصفحة الواحدة.
      const ids = step.blocks.flatMap(collectDiagrams).map((diagram) => diagram.id);
      expect(new Set(ids).size, `question ${n} repeats a figure`).toBe(ids.length);
    }
  });

  it('keeps the Q19 student solution and the corrector notes visible', () => {
    const q19 = lesson17Steps.find((step) => step.title === 'السؤال 19')!;
    const text = strings(q19.blocks).join(' ');
    expect(text).toContain('هذا ليس من معطيات النص');
    expect(text).toContain('نسيت تأكيد أنَّ $O$');
    expect(text).toContain('إذن $(OK)$ و $(BD)$ متعامدان');
  });

  it('exposes the real source objects the solution figures are reused from', () => {
    expect(Object.keys(L17_SCENES).sort()).toEqual(
      ['q10', 'q1Altitudes', 'q1Medians', 'q14', 'q17', 'q19', 'q21', 'q5'].sort(),
    );
  });
});
