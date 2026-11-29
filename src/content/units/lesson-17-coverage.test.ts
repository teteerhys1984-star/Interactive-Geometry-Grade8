import { describe, expect, it } from 'vitest';
import type { ContentBlock, DiagramSpec } from '../schema';
import { allLessons, getLesson } from '../registry';
import { lesson17 } from './lesson-17-unit-three-exercises';
import { lesson17Steps } from './lesson-17-steps';
import { L17_DERIVED_SOLUTIONS, L17_TEACHER_NOTES } from './lesson-17-teacher';
import { L17_GIVEN_FIGURES, L17_SCENES } from './lesson-17-figures';
import { L17_SOLUTION_FIGURES } from './lesson-17-solution-figures';
import { L17_SOURCE_PAGE } from './lesson-17-questions';

/**
 * ============================================================================
 *  الوحدة الثالثة — «تمارين الوحدة الثالثة» · COVERAGE
 * ============================================================================
 *
 *  The printed sequence, the Q8 gap, the parent/child hierarchy, the solution
 *  coverage and the figure separation — checked against the real registered
 *  content, not against a copy of it.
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

    // Q1: nine green sub-items ①–⑨, two of them carrying a figure.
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
    // Q2: seven blue items ①–⑦.
    expect(groupsOf(1).map((group) => group.title)).toEqual(['①', '②', '③', '④', '⑤', '⑥', '⑦']);
    // Q3: one numbered group of three items, not three top-level questions.
    expect(groupsOf(2)).toHaveLength(1);
    expect(groupsOf(2)[0]!.items).toHaveLength(3);
    // Q15: the printed ①/② sub-sub-items stay subordinate to item 2.
    expect(groupsOf(13)).toHaveLength(3);
    expect(groupsOf(13)[1]!.items).toHaveLength(2);
    // Q13: four printed bullet items keep the bullet label.
    const q13 = groupsOf(11)[0]!;
    expect(q13.items.map((item) => item.label)).toEqual(['•', '•', '•', '•']);
    // Q18: five numbered items.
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

describe('Unit 3 exercise set — teacher coverage', () => {
  it('carries one solution per printed main question, and none for 8', () => {
    expect(L17_DERIVED_SOLUTIONS).toHaveLength(28);
    const numbers = L17_DERIVED_SOLUTIONS.map((solution) =>
      Number(solution.id.replace('l17-q', '')),
    );
    expect(numbers).toEqual(QUESTION_NUMBERS);
    expect(numbers).not.toContain(8);
    expect(lesson17.teacherResources?.textbookSolutions).toHaveLength(28);
  });

  it('gives every solution a reference to its own printed question', () => {
    for (const [index, solution] of L17_DERIVED_SOLUTIONS.entries()) {
      const n = QUESTION_NUMBERS[index];
      expect(solution.reference).toBe(`${L17_SOURCE_PAGE} — السؤال ${n}`);
      expect(solution.question.length).toBeGreaterThan(10);
      expect(solution.blocks.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('solves every printed part with reasoning, not a bare number', () => {
    const textOf = (index: number) => strings(L17_DERIVED_SOLUTIONS[index]!.blocks).join(' ');
    // Every numbered question demands an argument/construction, so every
    // solution must carry at least one ordered list or explanatory callout.
    for (const solution of L17_DERIVED_SOLUTIONS) {
      const kinds = solution.blocks.map((block) => block.type);
      expect(kinds.some((kind) => kind === 'list' || kind === 'callout' || kind === 'table')).toBe(
        true,
      );
      expect(strings(solution.blocks).join(' ').length).toBeGreaterThan(80);
    }
    expect(textOf(4)).toContain('مركز تعامد');
    expect(textOf(16)).toContain('$J_1$');
    expect(textOf(18)).toContain('مركز الدائرة الماسة');
    expect(textOf(24)).toContain('تناصف القطرين');
  });

  it('flags the source limits instead of hiding them', () => {
    const limited = L17_DERIVED_SOLUTIONS.filter((solution) => solution.limitation);
    expect(limited.map((solution) => solution.id)).toEqual(['l17-q17', 'l17-q19']);
    expect(limited[0]!.limitation).toContain('NG');
  });

  it('Q2 ⑦: the student figure and the teacher solution tell one and the same story', () => {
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
    expect(text).toContain('⑦ غير موافق');
    expect(text).toContain('20°');
    expect(text).toContain('38°');
    expect(text).toContain('18°');
    expect(text).toContain('ليس منصف');
    expect(text).toContain('\\neq');
    expect(text).not.toContain('≠');
    expect(solution.limitation).toBeUndefined();

    // No lingering claim that a "consistent-angle" figure replaced impossible data.
    const allText = [
      ...lesson17Steps.flatMap((s) => strings(s.blocks)),
      ...L17_DERIVED_SOLUTIONS.flatMap((s) => strings(s.blocks)),
    ].join(' ');
    expect(allText).not.toContain('بزوايا متسقة');
    expect(allText).not.toContain('لا يمكن بناء شكل مطابق');
  });

  it('keeps the editorial ledger free of a fabricated question 8', () => {
    const notes = strings(L17_TEACHER_NOTES).join(' ');
    expect(notes).toContain('لا وجود لسؤال مطبوع بالرقم 8');
    expect(notes).toContain('الأسئلة 1–7 و 9–29');
    expect(notes).toContain('لم يُؤلَّف هذا السؤال');
    expect(L17_DERIVED_SOLUTIONS.some((solution) => solution.id === 'l17-q8')).toBe(false);
    expect(notes).not.toContain('حلّ السؤال 8');
  });
});

describe('Unit 3 exercise set — figure separation and leakage', () => {
  const studentDiagrams = lesson17Steps.flatMap((step) => step.blocks.flatMap(collectDiagrams));
  const solutionDiagrams = L17_SOLUTION_FIGURES.flatMap((figure) => collectDiagrams(figure.block));

  it('puts only the nine printed figures in front of the student', () => {
    expect(L17_GIVEN_FIGURES).toHaveLength(9);
    expect(studentDiagrams.map((diagram) => diagram.id).sort()).toEqual(
      [
        'fig-u3e-q1-altitudes',
        'fig-u3e-q1-medians',
        'fig-u3e-q2-angles',
        'fig-u3e-q5-triangle',
        'fig-u3e-q10-parallelogram',
        'fig-u3e-q14-incenter',
        'fig-u3e-q17-medians',
        'fig-u3e-q19-bisectors',
        'fig-u3e-q21-quadrilateral',
      ].sort(),
    );
  });

  it('keeps all 25 solution figures out of the student sequence', () => {
    expect(L17_SOLUTION_FIGURES).toHaveLength(25);
    expect(solutionDiagrams).toHaveLength(25);
    const studentIds = new Set(studentDiagrams.map((diagram) => diagram.id));
    for (const diagram of solutionDiagrams) {
      expect(studentIds.has(diagram.id), `${diagram.id} leaked into a student step`).toBe(false);
    }
  });

  it('never prints a teacher-only answer inside a student step', () => {
    const studentText = lesson17Steps
      .flatMap((step) => [step.title, step.kicker ?? '', ...strings(step.blocks)])
      .join(' ');
    for (const forbidden of [
      'البرهان المحرَّر',
      'المخطط مكتملاً',
      'خطوات الإنشاء',
      'النتيجة',
      'القاعدة المستعملة',
      'تصحيح حلّ الطالب',
    ]) {
      expect(studentText, `student view leaks “${forbidden}”`).not.toContain(forbidden);
    }
    const solutionText = L17_DERIVED_SOLUTIONS.flatMap((solution) => strings(solution.blocks)).join(
      ' ',
    );
    expect(solutionText).toContain('البرهان المحرَّر');
    expect(studentText).toContain('حلّ الطالب');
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
