import type { ContentBlock, LessonStep } from '@/content/schema';
import { l17StepFigure, l17StudentSolution } from './lesson-17-teacher';
import {
  L17_Q10_ITEM_1,
  L17_Q10_ITEM_2,
  L17_Q10_ITEM_3,
  L17_Q10_ITEM_4,
  L17_Q10_STEM,
  L17_Q11_ITEM_1,
  L17_Q11_ITEM_2,
  L17_Q11_ITEM_3,
  L17_Q11_STEM,
  L17_Q12_ITEM_1,
  L17_Q12_ITEM_2,
  L17_Q12_STEM,
  L17_Q13_ITEM_1,
  L17_Q13_ITEM_2,
  L17_Q13_ITEM_3,
  L17_Q13_ITEM_4,
  L17_Q13_STEM,
  L17_Q14_ITEM_1,
  L17_Q14_ITEM_2,
  L17_Q14_STEM,
  L17_Q15_HINT,
  L17_Q15_ITEM_1,
  L17_Q15_ITEM_2,
  L17_Q15_ITEM_2_A,
  L17_Q15_ITEM_2_B,
  L17_Q15_ITEM_3,
  L17_Q16_ITEM_1,
  L17_Q16_ITEM_2,
  L17_Q16_ITEM_3,
  L17_Q16_ITEM_4,
  L17_Q17_ITEM_1,
  L17_Q17_ITEM_2,
  L17_Q17_STEM,
  L17_Q18_ITEM_1,
  L17_Q18_ITEM_2,
  L17_Q18_ITEM_3,
  L17_Q18_ITEM_4,
  L17_Q18_ITEM_5,
  L17_Q19_CORRECTION_1,
  L17_Q19_CORRECTION_2,
  L17_Q19_DRAWING_LABEL,
  L17_Q19_INTRO,
  L17_Q19_ITEM_1,
  L17_Q19_ITEM_2,
  L17_Q19_SOLUTION_TITLE,
  L17_Q19_STUDENT_1,
  L17_Q19_STUDENT_2,
  L17_Q19_STUDENT_3,
  L17_Q19_TEXT,
  L17_Q19_TEXT_HEADING,
  L17_Q19_TITLE,
  L17_Q1_ITEM_1,
  L17_Q1_ITEM_1_OPTION_1,
  L17_Q1_ITEM_1_OPTION_2,
  L17_Q1_ITEM_1_OPTION_3,
  L17_Q1_ITEM_2,
  L17_Q1_ITEM_2_OPTION_1,
  L17_Q1_ITEM_2_OPTION_2,
  L17_Q1_ITEM_2_OPTION_3,
  L17_Q1_ITEM_3,
  L17_Q1_ITEM_4,
  L17_Q1_ITEM_5,
  L17_Q1_ITEM_5_OPTION_1,
  L17_Q1_ITEM_5_OPTION_2,
  L17_Q1_ITEM_5_OPTION_3,
  L17_Q1_ITEM_6,
  L17_Q1_ITEM_6_OPTION_1,
  L17_Q1_ITEM_6_OPTION_2,
  L17_Q1_ITEM_6_OPTION_3,
  L17_Q1_ITEM_7,
  L17_Q1_ITEM_7_OPTION_1,
  L17_Q1_ITEM_7_OPTION_2,
  L17_Q1_ITEM_7_OPTION_3,
  L17_Q1_ITEM_8,
  L17_Q1_ITEM_8_OPTION_1,
  L17_Q1_ITEM_8_OPTION_2,
  L17_Q1_ITEM_8_OPTION_3,
  L17_Q1_ITEM_9,
  L17_Q1_STEM,
  L17_Q20_CHART_COLUMNS,
  L17_Q20_CHART_ROWS,
  L17_Q20_GUIDANCE_1,
  L17_Q20_GUIDANCE_2,
  L17_Q20_STEM,
  L17_Q21_GUIDANCE_1,
  L17_Q21_GUIDANCE_2,
  L17_Q21_GUIDANCE_3,
  L17_Q21_ITEM_1,
  L17_Q21_ITEM_2,
  L17_Q21_STEM,
  L17_Q22_ITEM_1,
  L17_Q22_ITEM_2,
  L17_Q22_ITEM_3,
  L17_Q23_STEM,
  L17_Q24_ITEM_1,
  L17_Q24_ITEM_2,
  L17_Q24_ITEM_3,
  L17_Q25_STEM,
  L17_Q25_TASK,
  L17_Q26_ITEM_1,
  L17_Q26_ITEM_2,
  L17_Q26_ITEM_3,
  L17_Q26_ITEM_4,
  L17_Q26_ITEM_5,
  L17_Q26_STEM,
  L17_Q27_ITEM_1,
  L17_Q27_ITEM_2,
  L17_Q27_ITEM_3,
  L17_Q27_ITEM_4,
  L17_Q28_STEM,
  L17_Q28_TASK,
  L17_Q29_STEM,
  L17_Q29_TASK,
  L17_Q2_ITEM_1,
  L17_Q2_ITEM_2,
  L17_Q2_ITEM_3,
  L17_Q2_ITEM_4,
  L17_Q2_ITEM_5,
  L17_Q2_ITEM_6,
  L17_Q2_ITEM_7,
  L17_Q2_STEM,
  L17_Q3_ITEM_1,
  L17_Q3_ITEM_2,
  L17_Q3_ITEM_3,
  L17_Q3_STEM,
  L17_Q4_STEM,
  L17_Q5_STEM,
  L17_Q5_TASK,
  L17_Q6_STEM,
  L17_Q6_TASK,
  L17_Q7_ITEM_1,
  L17_Q7_ITEM_2,
  L17_Q9_ITEM_1,
  L17_Q9_ITEM_2,
  exerciseSource,
} from './lesson-17-questions';
import {
  fig17Q10,
  fig17Q14,
  fig17Q17,
  fig17Q19,
  fig17Q1Altitudes,
  fig17Q1Medians,
  fig17Q21,
  fig17Q2Angles,
  fig17Q5,
} from './lesson-17-figures';

/**
 * ============================================================================
 *  الوحدة الثالثة — «تمارين الوحدة الثالثة» · THE STUDENT SEQUENCE
 * ============================================================================
 *
 *  One `origin: 'source'` step per printed main question, in printed order:
 *
 *    1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
 *    21, 22, 23, 24, 25, 26, 27, 28, 29
 *
 *  The printed number 8 is absent from the supplied source. No step carries
 *  it, no later exercise is renumbered, and no placeholder stands in its
 *  place: the sequence visibly runs «السؤال 7» then «السؤال 9».
 *
 *  NOTHING TEACHER-ONLY IS HERE:
 *
 *    • no platform solution, no answer key, no worked proof and no
 *      answer-revealing hint;
 *    • the printed student solution of Q19 and its two red corrector notes ARE
 *      source text — the task is to correct them — so they are reproduced;
 *    • solution figures live only in `lesson-17-solutions.ts`;
 *    • green main questions and their blue/numbered sub-items keep their
 *      hierarchy through `questionGroup` (parent stem + titled sub-groups).
 * ============================================================================
 */

const paragraph = (text: string): ContentBlock => ({ type: 'paragraph', text });

interface GroupItem {
  label?: string;
  text: string;
}

const group = (title: string | null, items: GroupItem[]): ContentBlock => ({
  type: 'questionGroup',
  ...(title ? { title } : {}),
  items,
});

const Q1_OPTIONS = [
  L17_Q1_ITEM_2_OPTION_1,
  L17_Q1_ITEM_2_OPTION_2,
  L17_Q1_ITEM_2_OPTION_3,
] as const;

const step1: LessonStep = {
  id: 'l17-step-01-one-correct-answer',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 1',
  title: 'السؤال 1',
  source: exerciseSource(1),
  blocks: [
    paragraph(L17_Q1_STEM),
    group('①', [
      { label: '·', text: L17_Q1_ITEM_1 },
      { label: '①', text: L17_Q1_ITEM_1_OPTION_1 },
      { label: '②', text: L17_Q1_ITEM_1_OPTION_2 },
      { label: '③', text: L17_Q1_ITEM_1_OPTION_3 },
    ]),
    group('②', [
      { label: '·', text: L17_Q1_ITEM_2 },
      ...Q1_OPTIONS.map((text, index) => ({ label: ['①', '②', '③'][index], text })),
    ]),
    group('③', [
      { label: '·', text: L17_Q1_ITEM_3 },
      ...Q1_OPTIONS.map((text, index) => ({ label: ['①', '②', '③'][index], text })),
    ]),
    group('④', [
      { label: '·', text: L17_Q1_ITEM_4 },
      ...Q1_OPTIONS.map((text, index) => ({ label: ['①', '②', '③'][index], text })),
    ]),
    group('⑤', [
      { label: '·', text: L17_Q1_ITEM_5 },
      { label: '①', text: L17_Q1_ITEM_5_OPTION_1 },
      { label: '②', text: L17_Q1_ITEM_5_OPTION_2 },
      { label: '③', text: L17_Q1_ITEM_5_OPTION_3 },
    ]),
    group('⑥', [
      { label: '·', text: L17_Q1_ITEM_6 },
      { label: '①', text: L17_Q1_ITEM_6_OPTION_1 },
      { label: '②', text: L17_Q1_ITEM_6_OPTION_2 },
      { label: '③', text: L17_Q1_ITEM_6_OPTION_3 },
    ]),
    group('⑦', [
      { label: '·', text: L17_Q1_ITEM_7 },
      { label: '①', text: L17_Q1_ITEM_7_OPTION_1 },
      { label: '②', text: L17_Q1_ITEM_7_OPTION_2 },
      { label: '③', text: L17_Q1_ITEM_7_OPTION_3 },
    ]),
    group('⑧', [
      { label: '·', text: L17_Q1_ITEM_8 },
      { label: '①', text: L17_Q1_ITEM_8_OPTION_1 },
      { label: '②', text: L17_Q1_ITEM_8_OPTION_2 },
      { label: '③', text: L17_Q1_ITEM_8_OPTION_3 },
    ]),
    fig17Q1Altitudes,
    group('⑨', [
      { label: '·', text: L17_Q1_ITEM_9 },
      { label: '①', text: L17_Q1_ITEM_8_OPTION_1 },
      { label: '②', text: L17_Q1_ITEM_8_OPTION_2 },
      { label: '③', text: L17_Q1_ITEM_8_OPTION_3 },
    ]),
    fig17Q1Medians,
  ],
};

const step2: LessonStep = {
  id: 'l17-step-02-agree-or-not',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 2',
  title: 'السؤال 2',
  source: exerciseSource(2),
  blocks: [
    paragraph(L17_Q2_STEM),
    group('①', [{ label: '·', text: L17_Q2_ITEM_1 }]),
    group('②', [{ label: '·', text: L17_Q2_ITEM_2 }]),
    group('③', [{ label: '·', text: L17_Q2_ITEM_3 }]),
    group('④', [{ label: '·', text: L17_Q2_ITEM_4 }]),
    group('⑤', [{ label: '·', text: L17_Q2_ITEM_5 }]),
    group('⑥', [{ label: '·', text: L17_Q2_ITEM_6 }]),
    group('⑦', [{ label: '·', text: L17_Q2_ITEM_7 }]),
    fig17Q2Angles,
  ],
};

const step3: LessonStep = {
  id: 'l17-step-03-isosceles-circumcircle',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 3',
  title: 'السؤال 3',
  source: exerciseSource(3),
  blocks: [
    paragraph(L17_Q3_STEM),
    group(null, [
      { label: '①', text: L17_Q3_ITEM_1 },
      { label: '②', text: L17_Q3_ITEM_2 },
      { label: '③', text: L17_Q3_ITEM_3 },
    ]),
  ],
};

const step4: LessonStep = {
  id: 'l17-step-04-the-well',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 4',
  title: 'السؤال 4',
  source: exerciseSource(4),
  blocks: [paragraph(L17_Q4_STEM)],
};

const step5: LessonStep = {
  id: 'l17-step-05-two-right-triangles',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 5',
  title: 'السؤال 5',
  source: exerciseSource(5),
  blocks: [paragraph(L17_Q5_STEM), fig17Q5, paragraph(L17_Q5_TASK)],
};

const step6: LessonStep = {
  id: 'l17-step-06-5-6-7-bisectors',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 6',
  title: 'السؤال 6',
  source: exerciseSource(6),
  blocks: [paragraph(L17_Q6_STEM), paragraph(L17_Q6_TASK)],
};

const step7: LessonStep = {
  id: 'l17-step-07-equilateral',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 7',
  title: 'السؤال 7',
  source: exerciseSource(7),
  blocks: [
    group(null, [
      { label: '①', text: L17_Q7_ITEM_1 },
      { label: '②', text: L17_Q7_ITEM_2 },
    ]),
  ],
};

/* The next printed number is 9: the source has no question 8. */
const step9: LessonStep = {
  id: 'l17-step-09-reflections',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 9',
  title: 'السؤال 9',
  source: exerciseSource(9),
  blocks: [
    group(null, [
      { label: '①', text: L17_Q9_ITEM_1 },
      { label: '②', text: L17_Q9_ITEM_2 },
    ]),
  ],
};

const step10: LessonStep = {
  id: 'l17-step-10-outside-the-parallelogram',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 10',
  title: 'السؤال 10',
  source: exerciseSource(10),
  blocks: [
    paragraph(L17_Q10_STEM),
    fig17Q10,
    group(null, [
      { label: '1.', text: L17_Q10_ITEM_1 },
      { label: '2.', text: L17_Q10_ITEM_2 },
      { label: '3.', text: L17_Q10_ITEM_3 },
      { label: '4.', text: L17_Q10_ITEM_4 },
    ]),
  ],
};

const step11: LessonStep = {
  id: 'l17-step-11-two-centroids',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 11',
  title: 'السؤال 11',
  source: exerciseSource(11),
  blocks: [
    paragraph(L17_Q11_STEM),
    group(null, [
      { label: '1.', text: L17_Q11_ITEM_1 },
      { label: '2.', text: L17_Q11_ITEM_2 },
      { label: '3.', text: L17_Q11_ITEM_3 },
    ]),
  ],
};

const step12: LessonStep = {
  id: 'l17-step-12-a-point-on-the-base',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 12',
  title: 'السؤال 12',
  source: exerciseSource(12),
  blocks: [
    paragraph(L17_Q12_STEM),
    group(null, [
      { label: '1.', text: L17_Q12_ITEM_1 },
      { label: '2.', text: L17_Q12_ITEM_2 },
    ]),
  ],
};

const step13: LessonStep = {
  id: 'l17-step-13-four-remarkable-lines',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 13',
  title: 'السؤال 13',
  source: exerciseSource(13),
  blocks: [
    paragraph(L17_Q13_STEM),
    group(null, [
      { label: '•', text: L17_Q13_ITEM_1 },
      { label: '•', text: L17_Q13_ITEM_2 },
      { label: '•', text: L17_Q13_ITEM_3 },
      { label: '•', text: L17_Q13_ITEM_4 },
    ]),
  ],
};

const step14: LessonStep = {
  id: 'l17-step-14-what-does-o-suggest',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 14',
  title: 'السؤال 14',
  source: exerciseSource(14),
  blocks: [
    paragraph(L17_Q14_STEM),
    fig17Q14,
    group(null, [
      { label: '1.', text: L17_Q14_ITEM_1 },
      { label: '2.', text: L17_Q14_ITEM_2 },
    ]),
  ],
};

const step15: LessonStep = {
  id: 'l17-step-15-drawing-altitudes',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 15',
  title: 'السؤال 15',
  source: exerciseSource(15),
  blocks: [
    {
      type: 'callout',
      variant: 'hint',
      blocks: [paragraph(L17_Q15_HINT)],
    },
    group(null, [
      { label: '1.', text: L17_Q15_ITEM_1 },
      { label: '2.', text: L17_Q15_ITEM_2 },
    ]),
    group(null, [
      { label: '①', text: L17_Q15_ITEM_2_A },
      { label: '②', text: L17_Q15_ITEM_2_B },
    ]),
    group(null, [{ label: '3.', text: L17_Q15_ITEM_3 }]),
  ],
};

const step16: LessonStep = {
  id: 'l17-step-16-drawing-bisectors',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 16',
  title: 'السؤال 16',
  source: exerciseSource(16),
  blocks: [
    group(null, [
      { label: '1.', text: L17_Q16_ITEM_1 },
      { label: '2.', text: L17_Q16_ITEM_2 },
      { label: '3.', text: L17_Q16_ITEM_3 },
      { label: '4.', text: L17_Q16_ITEM_4 },
    ]),
  ],
};

const step17: LessonStep = {
  id: 'l17-step-17-using-the-centroid',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 17',
  title: 'السؤال 17',
  source: exerciseSource(17),
  blocks: [
    paragraph(L17_Q17_STEM),
    fig17Q17,
    group(null, [
      { label: '①', text: L17_Q17_ITEM_1 },
      { label: '②', text: L17_Q17_ITEM_2 },
    ]),
  ],
};

const step18: LessonStep = {
  id: 'l17-step-18-reflecting-the-orthocentre',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 18',
  title: 'السؤال 18',
  source: exerciseSource(18),
  blocks: [
    group(null, [
      { label: '①', text: L17_Q18_ITEM_1 },
      { label: '②', text: L17_Q18_ITEM_2 },
      { label: '③', text: L17_Q18_ITEM_3 },
      { label: '④', text: L17_Q18_ITEM_4 },
      { label: '⑤', text: L17_Q18_ITEM_5 },
    ]),
  ],
};

const step19: LessonStep = {
  id: 'l17-step-19-editing-a-proof',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 19',
  title: 'السؤال 19',
  source: exerciseSource(19),
  blocks: [
    paragraph(L17_Q19_TITLE),
    paragraph(L17_Q19_INTRO),
    {
      type: 'callout',
      variant: 'note',
      title: L17_Q19_TEXT_HEADING,
      blocks: [
        paragraph(L17_Q19_TEXT),
        group(null, [
          { label: '1.', text: L17_Q19_ITEM_1 },
          { label: '2.', text: L17_Q19_ITEM_2 },
        ]),
      ],
    },
    paragraph(L17_Q19_SOLUTION_TITLE),
    paragraph(L17_Q19_DRAWING_LABEL),
    fig17Q19,
    {
      type: 'table',
      columns: ['حلّ الطالب', 'ملاحظة المصحّح'],
      rows: [
        [L17_Q19_STUDENT_1, L17_Q19_CORRECTION_1],
        [L17_Q19_STUDENT_2, L17_Q19_CORRECTION_2],
        [L17_Q19_STUDENT_3, '—'],
      ],
    },
  ],
};

const step20: LessonStep = {
  id: 'l17-step-20-angle-bisector-in-a-circle',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 20',
  title: 'السؤال 20',
  source: exerciseSource(20),
  blocks: [
    paragraph(L17_Q20_STEM),
    {
      type: 'callout',
      variant: 'hint',
      title: 'توجيه',
      blocks: [
        group(null, [
          { label: '•', text: L17_Q20_GUIDANCE_1 },
          { label: '•', text: L17_Q20_GUIDANCE_2 },
        ]),
        {
          type: 'table',
          columns: [...L17_Q20_CHART_COLUMNS],
          rows: L17_Q20_CHART_ROWS.map((row) => [...row]),
        },
      ],
    },
  ],
};

const step21: LessonStep = {
  id: 'l17-step-21-two-right-angles',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 21',
  title: 'السؤال 21',
  source: exerciseSource(21),
  blocks: [
    paragraph(L17_Q21_STEM),
    fig17Q21,
    group(null, [
      { label: '1.', text: L17_Q21_ITEM_1 },
      { label: '2.', text: L17_Q21_ITEM_2 },
    ]),
    {
      type: 'callout',
      variant: 'hint',
      title: 'توجيه',
      blocks: [
        group(null, [
          { label: '•', text: L17_Q21_GUIDANCE_1 },
          { label: '•', text: L17_Q21_GUIDANCE_2 },
          { label: '•', text: L17_Q21_GUIDANCE_3 },
        ]),
      ],
    },
  ],
};

const step22: LessonStep = {
  id: 'l17-step-22-angle-between-altitudes',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 22',
  title: 'السؤال 22',
  source: exerciseSource(22),
  blocks: [
    group(null, [
      { label: '1.', text: L17_Q22_ITEM_1 },
      { label: '2.', text: L17_Q22_ITEM_2 },
      { label: '3.', text: L17_Q22_ITEM_3 },
    ]),
  ],
};

const step23: LessonStep = {
  id: 'l17-step-23-drawing-with-the-centroid',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 23',
  title: 'السؤال 23',
  source: exerciseSource(23),
  blocks: [paragraph(L17_Q23_STEM)],
};

const step24: LessonStep = {
  id: 'l17-step-24-three-equal-ratios',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 24',
  title: 'السؤال 24',
  source: exerciseSource(24),
  blocks: [
    group(null, [
      { label: '1.', text: L17_Q24_ITEM_1 },
      { label: '2.', text: L17_Q24_ITEM_2 },
      { label: '3.', text: L17_Q24_ITEM_3 },
    ]),
  ],
};

const step25: LessonStep = {
  id: 'l17-step-25-centroid-and-parallelogram',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 25',
  title: 'السؤال 25',
  source: exerciseSource(25),
  blocks: [paragraph(L17_Q25_STEM), paragraph(L17_Q25_TASK)],
};

const step26: LessonStep = {
  id: 'l17-step-26-medial-triangle',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 26',
  title: 'السؤال 26',
  source: exerciseSource(26),
  blocks: [
    paragraph(L17_Q26_STEM),
    group(null, [
      { label: '1.', text: L17_Q26_ITEM_1 },
      { label: '2.', text: L17_Q26_ITEM_2 },
      { label: '3.', text: L17_Q26_ITEM_3 },
      { label: '4.', text: L17_Q26_ITEM_4 },
      { label: '5.', text: L17_Q26_ITEM_5 },
    ]),
  ],
};

const step27: LessonStep = {
  id: 'l17-step-27-centroid-and-areas',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 27',
  title: 'السؤال 27',
  source: exerciseSource(27),
  blocks: [
    group(null, [
      { label: '1.', text: L17_Q27_ITEM_1 },
      { label: '2.', text: L17_Q27_ITEM_2 },
      { label: '3.', text: L17_Q27_ITEM_3 },
      { label: '4.', text: L17_Q27_ITEM_4 },
    ]),
  ],
};

const step28: LessonStep = {
  id: 'l17-step-28-common-centroid',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 28',
  title: 'السؤال 28',
  source: exerciseSource(28),
  blocks: [paragraph(L17_Q28_STEM), paragraph(L17_Q28_TASK)],
};

const step29: LessonStep = {
  id: 'l17-step-29-right-triangle-incentre',
  origin: 'source',
  kicker: 'تمارين الوحدة الثالثة — السؤال 29',
  title: 'السؤال 29',
  source: exerciseSource(29),
  blocks: [paragraph(L17_Q29_STEM), paragraph(L17_Q29_TASK)],
};

/** The complete student sequence, in printed order, with the Q8 gap visible. */
/**
 * أرقام الأسئلة المطبوعة بترتيب الخطوات — بلا الرقم 8 الغائب من المصدر.
 * تُستعمل لربط كل خطوة بحلّها المشروح.
 */
const QUESTION_NUMBERS = [
  1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27,
  28, 29,
];

const BASE_STEPS: LessonStep[] = [
  step1,
  step2,
  step3,
  step4,
  step5,
  step6,
  step7,
  step9,
  step10,
  step11,
  step12,
  step13,
  step14,
  step15,
  step16,
  step17,
  step18,
  step19,
  step20,
  step21,
  step22,
  step23,
  step24,
  step25,
  step26,
  step27,
  step28,
  step29,
];

/**
 * كل خطوة تحمل حلّها المشروح في نهايتها: بطاقة «الحل خطوة بخطوة» المطويّة.
 *
 * هذا هو نموذج الوحدة الأولى نفسه (الدروس 5–7): يرى التلميذ نصّ السؤال
 * وشكله، ثم يحاول، ثم يكشف الحلّ بفروعه ونتيجته وتحقيقه وخطئه الشائع.
 */
export const lesson17Steps: LessonStep[] = BASE_STEPS.map((step, index) => {
  const number = QUESTION_NUMBERS[index];
  const card = number === undefined ? null : l17StudentSolution(number);
  const stepFigure = number === undefined ? [] : l17StepFigure(number);
  const blocks = [...step.blocks, ...stepFigure, ...(card ? [card] : [])];
  return card || stepFigure.length > 0 ? { ...step, blocks } : step;
});
