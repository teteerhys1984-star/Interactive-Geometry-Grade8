import { describe, expect, it } from 'vitest';
import { allLessons, referenceFigures, subject } from './registry';
import { lesson01TeacherSteps } from './units/lesson-01-exercises';
import { subjectSchema } from './schema';
import type { ContentBlock, DiagramSpec, Question } from './schema';
import { hasUnisolatedNotation } from '@/lib/bidi';

/**
 * ============================================================================
 *  SOURCE-FIDELITY TEST SUITE
 * ============================================================================
 *
 *  The guardrail that keeps the platform honest: every piece of student-facing
 *  content must be traceable to a real page of the real textbook, and must be
 *  free of invented or placeholder material.
 *
 *  Note the distinction enforced below:
 *    - a `reference` DIAGRAM is a legitimate, deliberate editorial outcome;
 *    - invented TEXT is never acceptable.
 * ============================================================================
 */

/** Strings that must never reach students — signals of invented content. */
const FORBIDDEN_PLACEHOLDERS = [
  'lorem',
  'ipsum',
  'لوريم',
  'todo',
  'tbd',
  'fixme',
  'placeholder',
  'نص تجريبي',
  'درس تجريبي',
  'محتوى مؤقت',
  'example content',
  'sample lesson',
];

function collectStrings(blocks: ContentBlock[]): string[] {
  const output: string[] = [];
  for (const block of blocks) {
    switch (block.type) {
      case 'paragraph':
        output.push(block.text);
        break;
      case 'math':
        if (block.label) output.push(block.label);
        break;
      case 'list':
        output.push(...block.items);
        break;
      case 'questionGroup':
        if (block.title) output.push(block.title);
        output.push(...block.items.map((item) => item.text));
        break;
      case 'figure':
        output.push(block.diagram.alt);
        if (block.diagram.caption) output.push(block.diagram.caption);
        break;
      case 'callout':
        if (block.title) output.push(block.title);
        output.push(...collectStrings(block.blocks));
        break;
      case 'teaching':
        output.push(block.title);
        output.push(...collectStrings(block.blocks));
        break;
      case 'compare':
        if (block.title) output.push(block.title);
        output.push(...block.columns);
        for (const row of block.rows) output.push(...row);
        break;
      case 'table':
        if (block.title) output.push(block.title);
        if (block.caption) output.push(block.caption);
        output.push(...block.columns);
        for (const row of block.rows) output.push(...row);
        break;
    }
  }
  return output;
}

function collectDiagrams(blocks: ContentBlock[]): DiagramSpec[] {
  const output: DiagramSpec[] = [];
  for (const block of blocks) {
    if (block.type === 'figure') output.push(block.diagram);
    if (block.type === 'callout') output.push(...collectDiagrams(block.blocks));
    if (block.type === 'teaching') output.push(...collectDiagrams(block.blocks));
  }
  return output;
}

function allDiagrams(): DiagramSpec[] {
  return allLessons.flatMap(({ lesson }) =>
    lesson.steps.flatMap((step) => collectDiagrams(step.blocks)),
  );
}

function allQuestions(): Question[] {
  const questions: Question[] = [];
  for (const unit of subject.units) {
    if (unit.assessment) questions.push(...unit.assessment.questions);
    for (const lesson of unit.lessons) {
      if (lesson.assessment) questions.push(...lesson.assessment.questions);
      for (const step of lesson.steps) {
        if (step.check) questions.push(step.check);
      }
    }
  }
  if (subject.finalAssessment) questions.push(...subject.finalAssessment.questions);
  return questions;
}

describe('course shell', () => {
  it('validates against the subject schema', () => {
    expect(() => subjectSchema.parse(subject)).not.toThrow();
  });
});

describe('implementation boundary — Lessons 1–16 across Units 1–3 (Lessons 6 and 7 are the independent Q3–15 and Q16–28 continuations)', () => {
  it('registers exactly three units, in curriculum order', () => {
    expect(subject.units).toHaveLength(3);
    expect(subject.units.map((unit) => unit.id)).toEqual([
      'unit-01-parallelograms-and-translation',
      'unit-02-triangles-midpoints-parallels',
      'unit-03-remarkable-lines',
    ]);
    // Page 30's «انطلاقة نشطة» opens Unit 2 but is not a lesson: the unit holds
    // its four lessons in curriculum order, and the source prints no unit
    // assessment. Registering the fourth (last) lesson does not complete the
    // unit — there is no completion gate and no unit-level assessment.
    expect(subject.units[1]?.lessons.map((lesson) => lesson.id)).toEqual([
      'lesson-08-triangle-midpoints',
      'lesson-09-parallel-from-midpoint',
      'lesson-10-parallel-lines-transversals',
      'lesson-11-three-ratios',
      'lesson-12-unit-two-exercises',
    ]);
    // Unit 3 opens on page 53 with «انطلاقة نشطة» and carries five questions of
    // its own, so that opener is taught as the entry of its first lesson rather
    // than dropped as Unit 2's opener was.
    expect(subject.units[2]?.lessons.map((lesson) => lesson.id)).toEqual([
      'lesson-13-side-bisector',
      'lesson-14-triangle-altitude',
      'lesson-15-triangle-median',
      'lesson-16-angle-bisector',
      'lesson-17-unit-three-exercises',
    ]);
    expect(subject.units[2]?.assessment).toBeUndefined();
  });

  it('registers exactly seventeen lessons in curriculum order', () => {
    expect(allLessons).toHaveLength(17);
    expect(allLessons[0]?.lesson.id).toBe('lesson-01-translation-and-properties');
    expect(allLessons[1]?.lesson.id).toBe('lesson-02-image-of-a-point');
    expect(allLessons[2]?.lesson.id).toBe('lesson-03-image-of-a-shape');
    expect(allLessons[3]?.lesson.id).toBe('lesson-04-triangle-congruence');
    expect(allLessons[4]?.lesson.id).toBe('lesson-05-unit-one-exercises');
    expect(allLessons[5]?.lesson.id).toBe('lesson-06-unit-one-exercises-continuation');
    expect(allLessons[6]?.lesson.id).toBe('lesson-07-unit-one-exercises-final');
    expect(allLessons[7]?.lesson.id).toBe('lesson-08-triangle-midpoints');
    expect(allLessons[7]?.unit.id).toBe('unit-02-triangles-midpoints-parallels');
    expect(allLessons[8]?.lesson.id).toBe('lesson-09-parallel-from-midpoint');
    expect(allLessons[8]?.unit.id).toBe('unit-02-triangles-midpoints-parallels');
    expect(allLessons[9]?.lesson.id).toBe('lesson-10-parallel-lines-transversals');
    expect(allLessons[9]?.unit.id).toBe('unit-02-triangles-midpoints-parallels');
    expect(allLessons[10]?.lesson.id).toBe('lesson-11-three-ratios');
    expect(allLessons[10]?.unit.id).toBe('unit-02-triangles-midpoints-parallels');
    expect(allLessons[11]?.lesson.id).toBe('lesson-12-unit-two-exercises');
    expect(allLessons[11]?.unit.id).toBe('unit-02-triangles-midpoints-parallels');
    expect(allLessons[12]?.lesson.id).toBe('lesson-13-side-bisector');
    expect(allLessons[12]?.unit.id).toBe('unit-03-remarkable-lines');
    expect(allLessons[13]?.lesson.id).toBe('lesson-14-triangle-altitude');
    expect(allLessons[13]?.unit.id).toBe('unit-03-remarkable-lines');
    expect(allLessons[14]?.lesson.id).toBe('lesson-15-triangle-median');
    expect(allLessons[14]?.unit.id).toBe('unit-03-remarkable-lines');
    expect(allLessons[15]?.lesson.id).toBe('lesson-16-angle-bisector');
    expect(allLessons[15]?.unit.id).toBe('unit-03-remarkable-lines');
    expect(allLessons[16]?.lesson.id).toBe('lesson-17-unit-three-exercises');
    expect(allLessons[16]?.unit.id).toBe('unit-03-remarkable-lines');
    expect(subject.units[1]?.lessons[0]?.id).toBe('lesson-08-triangle-midpoints');
    expect(subject.units[1]?.lessons[1]?.id).toBe('lesson-09-parallel-from-midpoint');
    expect(subject.units[1]?.lessons[2]?.id).toBe('lesson-10-parallel-lines-transversals');
    expect(subject.units[1]?.lessons[3]?.id).toBe('lesson-11-three-ratios');
    expect(subject.units[1]?.lessons[4]?.id).toBe('lesson-12-unit-two-exercises');
  });

  it('draws only on verified lesson pages or the supplied exercise images', () => {
    const pages = new Set<string>();
    for (const { lesson } of allLessons) {
      for (const step of lesson.steps) {
        if (step.source) pages.add(String(step.source.page));
        for (const diagram of collectDiagrams(step.blocks)) {
          if (diagram.source) pages.add(String(diagram.source.page));
        }
      }
    }
    for (const page of pages) {
      expect(
        [
          '3',
          '4',
          '5',
          '6',
          '7',
          '6–7',
          '8',
          '9',
          '10',
          '11',
          '12',
          '13',
          '14',
          '15',
          '16',
          '17',
          '18',
          '19',
          // Unit 2 — Lesson 1 (pages 31–33), Lesson 2 (pages 34–35),
          // Lesson 3 «مستقيمات متوازية وقاطعان» (pages 36–38) and Lesson 4
          // «تساوي ثلاث نسب» (pages 39–41).
          '31',
          '32',
          '33',
          '34',
          '35',
          '36',
          '37',
          '38',
          '39',
          '40',
          '41',
          '39–41',
          // Unit 3 — Lesson 1 «محور ضلع في المثلث»: page 53 is the unit opener,
          // pages 54–55 the lesson proper.
          '53',
          '54',
          '55',
          // Unit 3 — Lesson 2 «ارتفاع مثلث» (56–58), Lesson 3 «المتوسط في
          // المثلث» (59–61), Lesson 4 «منصّف زاوية مثلث» (62–63).
          '56',
          '57',
          '58',
          '59',
          '60',
          '61',
          '62',
          '63',
          '56–58',
          '59–61',
          '62–63',
          'صورة المصدر 1',
          'صورة المصدر 2',
          'صورة المصدر 3',
          'صورة المصدر 4',
          'صورة المصدر 5',
          // Range labels of the two grouped Lesson-5 source steps; they point
          // at the same supplied exercise images 1–5, not at new sources.
          'صور المصدر 1–3',
          'صور المصدر 4–5',
          ...Array.from({ length: 26 }, (_, index) => `صورة المصدر — السؤال ${index + 3}`),
          // Unit 2 — «تمارين الوحدة الثانية». The supplied pages carry no
          // printed page numbers, so every exercise is cited by its scan.
          'صور المصدر (الوحدة الثانية)',
          ...Array.from(
            { length: 34 },
            (_, index) => `صورة المصدر (الوحدة الثانية) — السؤال ${index + 1}`,
          ),
          // Unit 3 — «تمارين الوحدة الثالثة». As in Unit 2, the supplied pages
          // carry no printed page numbers, so every exercise is cited by its
          // scan. The set prints no question 8.
          'صور المصدر (الوحدة الثالثة)',
        ],
        `unexpected source page: ${page}`,
      ).toContain(page);
    }
  });

  it('invents no textbook assessment (the source prints none for these lessons)', () => {
    expect(subject.finalAssessment).toBeUndefined();
    expect(subject.units[0]?.assessment).toBeUndefined();

    // The lesson DOES carry a final assessment, but every question in it is
    // written by this platform and is labelled as such. Nothing is passed off
    // as a printed textbook exercise.
    for (const question of allQuestions()) {
      expect(question.origin, `question ${question.id} must be authored`).toBe('authored');
    }
  });

  it('invents no summary, objectives or vocabulary (absent from the source)', () => {
    for (const { lesson } of allLessons) {
      expect(lesson.summary, `lesson ${lesson.id}`).toBeUndefined();
      expect(lesson.objectives, `lesson ${lesson.id}`).toEqual([]);
      expect(lesson.vocabulary, `lesson ${lesson.id}`).toEqual([]);
    }
  });
});

describe('structural integrity', () => {
  it('has unique unit ids', () => {
    const ids = subject.units.map((unit) => unit.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has unique lesson ids across the whole course', () => {
    const ids = allLessons.map((entry) => entry.lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has unique step ids within each lesson', () => {
    for (const { lesson } of allLessons) {
      const ids = lesson.steps.map((step) => step.id);
      expect(new Set(ids).size, `duplicate step id in lesson ${lesson.id}`).toBe(ids.length);
    }
  });

  it('has unique diagram ids', () => {
    const ids = allDiagrams().map((diagram) => diagram.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps lesson ordering contiguous', () => {
    allLessons.forEach((entry, index) => {
      expect(entry.index).toBe(index);
    });
  });

  it('gives every step at least one content block', () => {
    for (const { lesson } of allLessons) {
      for (const step of lesson.steps) {
        expect(step.blocks.length, `empty step ${step.id}`).toBeGreaterThan(0);
      }
    }
  });
});

describe('source fidelity', () => {
  it('requires a textbook page reference on every lesson', () => {
    for (const { lesson } of allLessons) {
      expect(lesson.source, `lesson ${lesson.id} is missing a source`).toBeDefined();
      expect(String(lesson.source.page).length).toBeGreaterThan(0);
    }
  });

  it('requires a textbook page reference on every SOURCE step', () => {
    for (const { lesson } of allLessons) {
      for (const step of lesson.id === 'lesson-01-translation-and-properties'
        ? [...lesson.steps, ...lesson01TeacherSteps]
        : lesson.steps) {
        if (step.origin !== 'source') continue;
        expect(step.source, `step ${step.id} is missing a source`).toBeDefined();
        expect(String(step.source?.page).length).toBeGreaterThan(0);
      }
    }
  });

  it('gives authored steps no textbook page (they are not in the book)', () => {
    for (const { lesson } of allLessons) {
      for (const step of lesson.steps) {
        if (step.origin !== 'authored') continue;
        expect(step.source, `authored step ${step.id} must not claim a page`).toBeUndefined();
      }
    }
  });

  it('requires a textbook page reference on every question', () => {
    for (const question of allQuestions()) {
      if (question.origin !== 'textbook') continue;
      expect(question.source, `question ${question.id} is missing a source`).toBeDefined();
      expect(String(question.source?.page).length).toBeGreaterThan(0);
    }
  });

  it('contains no placeholder or invented-content markers', () => {
    const texts: string[] = [];
    for (const { lesson } of allLessons) {
      texts.push(lesson.title, ...(lesson.summary ? [lesson.summary] : []), ...lesson.objectives);
      for (const step of lesson.steps) {
        texts.push(step.title, ...(step.kicker ? [step.kicker] : []));
        texts.push(...collectStrings(step.blocks));
      }
    }
    for (const question of allQuestions()) texts.push(...collectStrings(question.prompt));

    for (const text of texts) {
      const lower = text.toLowerCase();
      for (const marker of FORBIDDEN_PLACEHOLDERS) {
        expect(lower.includes(marker), `placeholder "${marker}" found in: ${text}`).toBe(false);
      }
    }
  });

  it("preserves the source's hat/arc angle notation and never substitutes ∠", () => {
    for (const { lesson } of allLessons) {
      for (const step of lesson.steps) {
        for (const text of collectStrings(step.blocks)) {
          expect(text.includes('∠'), `∠ used instead of \\widehat in: ${text}`).toBe(false);
        }
        for (const block of step.blocks) {
          if (block.type === 'math') {
            expect(block.latex.includes('\\angle')).toBe(false);
          }
        }
      }
    }
  });
});

describe('BIDI safety of authored content', () => {
  it('has no bare mathematical notation outside $…$ delimiters', () => {
    for (const { lesson } of allLessons) {
      const texts = [
        ...(lesson.summary ? [lesson.summary] : []),
        ...lesson.objectives,
        ...lesson.steps.flatMap((step) => collectStrings(step.blocks)),
      ];
      for (const text of texts) {
        expect(
          hasUnisolatedNotation(text),
          `un-isolated notation in lesson ${lesson.id}: "${text}"`,
        ).toBe(false);
      }
    }
  });
});

describe('diagram contracts', () => {
  it('requires an Arabic description on every diagram', () => {
    for (const diagram of allDiagrams()) {
      expect(diagram.alt.trim().length, `diagram ${diagram.id} has no description`).toBeGreaterThan(
        0,
      );
    }
  });

  it('uses base-relative image sources so the GitHub Pages base path applies', () => {
    for (const diagram of allDiagrams()) {
      if (diagram.kind !== 'image') continue;
      expect(diagram.src.startsWith('/')).toBe(false);
    }
  });

  it('ships only the approved, source-located scans as images', () => {
    const images = allDiagrams().filter((diagram) => diagram.kind === 'image');
    // 22 Lesson 3 crops + the photograph Question 31 prints.
    expect(images).toHaveLength(23);
    for (const diagram of images) {
      expect(diagram.origin).toBe('textbook');
      expect(diagram.source).toBeDefined();
    }
    const lesson03 = images.filter((diagram) =>
      diagram.src.startsWith('diagrams/unit-01/lesson-03/'),
    );
    expect(lesson03).toHaveLength(22);
    for (const diagram of lesson03) {
      expect(diagram.src).toMatch(/^diagrams\/unit-01\/lesson-03\/[^/]+\.png$/);
      expect([11, 12, 13, 14, 15, 16]).toContain(diagram.source?.page);
    }
    // The Unit 2 exercise set contributes exactly one image: the photograph
    // Question 31 prints. It is a scan, so it is cited by its scan.
    const unit02 = images.filter((diagram) =>
      diagram.src.startsWith('diagrams/unit-02/exercises/'),
    );
    expect(unit02.map((diagram) => diagram.id)).toEqual(['fig-u2-q31-tower-photo']);
    for (const diagram of unit02) {
      expect(diagram.source?.page).toBe('صورة المصدر (الوحدة الثانية) — السؤال 31');
    }
  });

  it('gives every `reference` figure a textbook page number', () => {
    for (const diagram of allDiagrams()) {
      if (diagram.kind !== 'reference') continue;
      expect(diagram.source, `reference ${diagram.id} has no source`).toBeDefined();
      expect(String(diagram.source.page).length).toBeGreaterThan(0);
    }
  });

  it('records why each `reference` figure could not be reproduced faithfully', () => {
    for (const diagram of allDiagrams()) {
      if (diagram.kind !== 'reference') continue;
      expect(diagram.reason, `reference ${diagram.id} has no recorded reason`).toBeTruthy();
    }
  });

  it('exposes every reference figure through the registry for teacher reporting', () => {
    const fromBlocks = allDiagrams().filter((diagram) => diagram.kind === 'reference');
    expect(referenceFigures).toHaveLength(fromBlocks.length);
  });

  it('references only renderers that exist, or none at all', () => {
    for (const diagram of allDiagrams()) {
      expect(['image', 'reference', 'interactive', 'constructed']).toContain(diagram.kind);
    }
  });
});

/**
 * ============================================================================
 *  AUTHORED MATERIAL vs THE SOURCE
 * ============================================================================
 *
 *  Phase 5 added platform-written teaching steps, a final assessment and
 *  teacher resources. None of that may dilute the verbatim source. These
 *  tests pin the boundary in both directions:
 *    - the eight source steps are still present, unchanged and in order;
 *    - every added step, question and diagram is explicitly labelled authored.
 * ============================================================================
 */

/** Student source sequence: launch followed by ordinary lesson concepts. */
const SOURCE_STEP_IDS = [
  'launch-naming-area',
  'launch-properties',
  'launch-criteria',
  'launch-grid',
  'launch-marked',
  'launch-circles',
  'step-01-activity-damascus-pavement',
  'step-02-activity-another-translation',
  'step-03-learn-translation-concept',
  'step-04-properties-of-translation',
];

/**
 * Sentences that must survive verbatim. Chosen to span all three pages and
 * both activities, so any paraphrase or truncation breaks this test.
 */
const VERBATIM_CORPUS = [
  'قص الشكل واستعمله في النشاط الآتي',
  'الأسئلة الآتية تسمح بطرح مفهوم الانسحاب وفق مستقيم.',
  'وفق أية حركة يمكن أن تنتقل قصاصة الحجر ① لتنطبق على قصاصة الحجر ②؟',
  'نقول إن الحجر ② هو صورة الحجر ① وفق الانسحاب الذي ينقل النقطة $A$ إلى النقطة $B$.',
  'هل يوجد انسحاب ينقل الحجر ⑧ إلى الحجر ⑪؟ إنْ نعم، ما هو؟',
  'يحافظ الانسحاب على:',
  'لدينا في الشكل التالي 15 متوازي أضلاع طبوقة مرقمة من الرقم 1 حتى الرقم 15.',
  'اشرح لماذا الشكل الأحمر ليس صورة للشكل الأزرق وفق انسحاب.',
  'دلّ على كل شكل وصورته وفق انسحاب.',
  'استنتج مساحة المنطقة الملونة باللون الأزرق',
];

/**
 * Textbook figures this platform is allowed to REDRAW rather than place behind
 * a `reference` placeholder. A figure only joins this list when every point it
 * contains sits on an integer lattice node that was read from the scan AND
 * verified arithmetically. The verification record lives in
 * docs/LESSON-02-FIGURES.md; nothing here is eyeballed or approximated.
 */
const VERIFIED_TEXTBOOK_FIGURES = [
  'fig-8-activity-grid',
  'fig-10-exercise-3-grid',
  // Lesson 5 reproductions use only incidence, orientation, equality marks and
  // integer grid counts that are unambiguous in the five supplied images.
  'fig-ex5-q1-1',
  'fig-ex5-q1-8',
  'fig-ex5-q1-9',
  'fig-ex5-q2-1',
  'fig-ex5-q2-3',
  // Lesson 6 reconstructions carry only the relations the printed page states:
  // incidence, one parallel direction, right-angle/equality marks and the two
  // grids. No measured slope or distance is asserted anywhere. The per-figure
  // record is in docs/LESSON-06-FIGURES.md.
  'fig-ex6-q3-angle-bisector',
  'fig-ex6-q4-three-points',
  'fig-ex6-q6-grid-shape',
  'fig-ex6-q9-six-lines',
  'fig-ex6-q10-line-construction',
  'fig-ex6-q11-isosceles-altitude',
  'fig-ex6-q13-point-grid',
  'fig-ex6-q15-right-triangle',
  // Lesson 7 reconstructions carry no measured geometry: each one is fixed by
  // adjacency, the segments actually drawn, the shaded regions and the printed
  // equality marks. Question 23's chart carries text and arrows only. The
  // justification per figure is in docs/LESSON-07-FIGURES.md.
  'fig-ex7-q16-rect-parallelogram',
  'fig-ex7-q20-rectangle-diagonals',
  'fig-ex7-q23-proof-flow',
  'fig-ex7-q24-parallelogram',
  'fig-ex7-q25-rectangle',
  'fig-ex7-q26-rhombus',
  'fig-ex7-q27-isosceles',
  'fig-ex7-q28-parallels',
  // Lesson 4 reconstructions are derived from values printed on pages 17–19:
  // lengths, angle measures, right angles, "diagonals bisect each other",
  // "opposite sides of a parallelogram". Each derivation is written next to the
  // figure in src/content/units/lesson-04-geometry.ts and recorded, with its
  // arithmetic check, in docs/LESSON-04-FIGURES.md.
  'fig-17-activity-cases',
  'fig-18-example-sas',
  'fig-18-example-asa',
  'fig-18-example-sss',
  'fig-19-check-rectangle',
  'fig-19-kite',
  'fig-19-pairs',
  'fig-19-isosceles',
  // Unit 2 exercise-set reconstructions carry only what the printed page
  // states: incidence, the order of the points along a line, the printed
  // equality ticks, the printed parallel arrowheads and the printed
  // measurements. No measured angle or distance is asserted. The
  // justification per figure is in docs/UNIT-02-EXERCISES-FIGURES.md.
  'fig-u2-q20-flowchart',
  'fig-u2-q21-midpoint-quadrilateral',
  'fig-u2-q24-altitude-bisector',
  'fig-u2-q26-parallel-segment',
  'fig-u2-q27-unknowns',
  'fig-u2-q28-midpoint-parallel',
  'fig-u2-q29-equal-ratios',
  'fig-u2-q30-divide-segment',
  'fig-u2-q32-distance-towers',
  'fig-u2-q33-case-one',
  'fig-u2-q33-case-two',
  // Batch 1 — the figures printed with Questions 1 to 17. They carry only
  // what the printed page states: incidence, the order of the points along a
  // line, the printed equality ticks, the printed right-angle squares and
  // angle arcs, the printed parallel arrowheads and the printed
  // measurements. The justification per figure is in
  // docs/UNIT-02-EXERCISES-FIGURES.md.
  'fig-u2-q1-quadrilateral',
  'fig-u2-q1-case-three',
  'fig-u2-q1-case-two',
  'fig-u2-q1-case-one',
  'fig-u2-q1-thales-triangle',
  'fig-u2-q2-circles',
  'fig-u2-q2-triangle',
  'fig-u2-q2-quadrilateral',
  'fig-u2-q3-rectangle',
  'fig-u2-q4-triangle',
  'fig-u2-q5-medial-triangle',
  'fig-u2-q6-parallelogram',
  'fig-u2-q9-triangle',
  'fig-u2-q10-case-one',
  'fig-u2-q10-case-two',
  'fig-u2-q13-hidden-vertex',
  'fig-u2-q14-triangle',
  'fig-u2-q15-triangle',
  'fig-u2-q16-triangle',
  'fig-u2-q17-triangle',
  // Batch 2 — the three figures printed with Questions 18 and 19.
  'fig-u2-q18-case-one',
  'fig-u2-q18-case-two',
  'fig-u2-q19-proof-draft',
];

/** The eleven verbatim steps of Lesson 2, in printed order (pages 8–10). */
const LESSON_2_SOURCE_STEP_IDS = [
  'step-01-activity-squared-paper',
  'step-02-activity-blank-paper',
  'step-03-definition',
  'step-04-special-case',
  'step-05-knowledge-example',
  'step-06-construction-method',
  'step-07-justification',
  'step-08-check-understanding',
  'step-09-practice-1',
  'step-10-practice-2',
  'step-11-practice-3',
];

/** Lesson 2 sentences that must survive verbatim, spanning pages 8, 9 and 10. */
const LESSON_2_VERBATIM_CORPUS = [
  'ما صورة النقطة $M$ وفق الانسحاب الذي ينقل النقطة $A$ إلى النقطة $B$؟',
  'انقل الشكل المرافق إلى ورقة بيضاء.',
  "القول إنَّ « النقطة $M'$ هي صورة النقطة $M$ التي لا تنتمي إلى المستقيم $(AB)$، وفق الانسحاب الذي ينقل النقطة $A$ إلى النقطة $B$ » يعني أنَّ « الرباعي $ABM'M$ متوازي أضلاع » ويترتب على ذلك أنَّ القطعتين $[AM']$ و $[BM]$ متناصفتان.",
  "في حالة النقطة $M$ تنتمي إلى المستقيم $(AB)$، تكون النقاط $A$ و $B$ و $M'$ و $M$ على استقامة واحدة، وتكون القطعتان $[AM']$ و $[BM]$ متناصفتين.",
  'في الإنشاء الهندسي، نستعمل فقط فرجاراً ومسطرةً غير مدرجة.',
  "لنكمل $HGM$ إلى متوازي أضلاع $HGMM'$.",
  "فالرباعي $HGMM'$ متوازي أضلاع، ويترتب على ذلك أنَّ $M'$ هي صورة $M$.",
  'في كلٍ من الحالتين الآتيتين، ارسم الشكل الموافق ثم أكمل العبارتين الآتيتين:',
  'ارسم مثلثاً $ABC$، ثم ارسم باستعمال الفرجار:',
  'ارسم متوازي أضلاع $ABCD$ مركزه $M$، ثم انقل العبارات الآتية إلى دفترك وأكملها:',
  'انسخ الشبكة الآتية على صفحةٍ من دفترك:',
];

/** The sixteen source steps of Lesson 3, in printed order (pages 11–16). */
const LESSON_3_SOURCE_STEP_IDS = [
  'step-01-line-image-conjecture',
  'step-02-line-image-proof',
  'step-03-segment-ray-circle-activity',
  'step-04-image-of-a-line-rule',
  'step-05-construct-line-image-nonparallel',
  'step-06-construct-line-image-parallel',
  'step-07-parallel-perpendicular-images',
  'step-08-image-of-a-segment',
  'step-09-image-of-ray-and-circle',
  'step-10-how-to-draw-line-image',
  'step-11-square-application',
  'step-12-check-understanding',
  'step-13-practice-one',
  'step-14-practice-two',
  'step-15-practice-three',
  'step-16-practice-four',
];

/** Sentences spanning all six supplied pages; any omission or rewrite fails. */
const LESSON_3_VERBATIM_CORPUS = [
  'وفق الانسحاب، أي شكل وصورته قابلان للانطباق، فصورة مستقيم هي مستقيم.',
  "ما وضع المستقيمين $(d)$ و $(d')$ في كل حالة؟",
  "لماذا الرباعي $CC'E'E$ هو متوازي أضلاع؟",
  'في الرياضيات، وبشكل خاص في الهندسة، لا يجوز استنتاج الإجابة من الشكل، بل يجب أن تتم الإجابة بالبرهان عبر سلسلة من الاستنتاجات.',
  "صورة المستقيم $(d)$ وفق أي انسحاب هي مستقيم $(d')$ يوازي $(d)$.",
  "في هذه الحالة، ينطبق المستقيم $(d)$ على المستقيم $(d')$.",
  'صورة مستقيمين متوازيين، هما مستقيمان متوازيان.',
  'صورة مستقيمين متعامدين، هما مستقيمان متعامدان.',
  'لرسم صورة مستقيم وفق انسحاب، نرسم صورتي نقطتين منه (باستعمال الفرجار)، ثم نرسم المستقيم المار بهاتين النقطتين.',
  '$ABCD$ مربع طول ضلعه $3\\,cm$. ارسم هذا المربع على صفحة بيضاء، ثم ارسم صورته وفق الانسحاب الذي ينقل $D$ إلى $C$. تحقق مما أنشأت.',
  'صورة مستقيمين متوازيين وفق أي انسحاب هما ...............',
  "ما يمكنك قوله بما يتعلق بالمستقيمين $(d')$ و $(d'')$؟",
  "ما طول القطعة $[E'B']$؟ اشرح إجابتك.",
  'أي الأشكال الثلاثة هو رسمه؟',
  'رسم كلٌّ من عدنان وغسان وعصام النقطة $D$، صورة النقطة $C$ وفق الانسحاب الذي ينقل $B$ إلى $A$، مستعملين الطول نفسه للقطعة $[CD]$.',
];

describe('authored material never displaces the source', () => {
  const lesson = allLessons[0]!.lesson;

  it('keeps launch and ordinary source steps in order, with check/practice in Teacher Area', () => {
    const sourceIds = lesson.steps.filter((s) => s.origin === 'source').map((s) => s.id);
    expect(sourceIds).toEqual(SOURCE_STEP_IDS);
  });

  it('interleaves authored steps without reordering the source', () => {
    // Each authored step must be adjacent to source steps only — i.e. the
    // source sequence read on its own is still the printed sequence.
    expect(lesson.steps.filter((s) => s.origin === 'authored').length).toBeGreaterThan(0);
    expect(lesson.steps).toHaveLength(18);
  });

  it('still contains every checked verbatim sentence, character for character', () => {
    const haystack = lesson.steps
      .filter((step) => step.origin === 'source')
      .flatMap((step) => [
        step.title,
        ...(step.kicker ? [step.kicker] : []),
        ...collectStrings(step.blocks),
      ]);
    haystack.push(...lesson01TeacherSteps.flatMap((step) => collectStrings(step.blocks)));
    for (const sentence of VERBATIM_CORPUS) {
      expect(haystack, `verbatim sentence lost: ${sentence}`).toContain(sentence);
    }
  });

  it('labels every authored teaching step and gives it a teaching block', () => {
    for (const step of lesson.steps) {
      if (step.origin !== 'authored') continue;
      expect(step.kicker, `authored step ${step.id} must be badged`).toBe('شرح المنصّة');
    }
  });

  it('only redraws a textbook figure when its coordinates were verified', () => {
    for (const diagram of allDiagrams()) {
      if (diagram.kind !== 'constructed' && diagram.kind !== 'interactive') continue;
      if (diagram.origin === 'authored') continue;
      expect(
        VERIFIED_TEXTBOOK_FIGURES,
        `${diagram.id} redraws a textbook figure without a verification record`,
      ).toContain(diagram.id);
      expect(diagram.source, `${diagram.id} must cite the page it reproduces`).toBeDefined();
    }
  });

  it('keeps textbook figures either as faithful references or approved source images', () => {
    const textbookFigures = allDiagrams().filter((d) => d.origin === 'textbook');
    // 60 before Lesson 4 was rebuilt. Lesson 4 replaced its ten `reference`
    // placeholders with eight natively reconstructed textbook figures plus two
    // badged platform drawings (page 17's unmeasured sketches), so the textbook
    // total is now 58 — and no Lesson 4 figure is a placeholder any more.
    // 58 before the Unit 2 exercise set was added. That set brings eleven
    // reconstructed textbook figures and one approved source photograph of
    // Question 31, so the textbook total is now 70.
    // Batch 1 of the same set adds the twenty figures printed with
    // Questions 1 to 17, and Batch 2 adds the three figures printed with
    // Questions 18 and 19, so the textbook total was 93. The Unit 3 exercise
    // set adds one printed figure (Question 2 ⑦); its printed marks are
    // consistent when the 20° arc is read between [BI] and [BC], so it is
    // reconstructed as an authored schematic and stays out of this list. The
    // textbook total remains 93 and no lesson-17 figure is a placeholder.
    expect(textbookFigures).toHaveLength(93);
    expect(new Set(textbookFigures.map((d) => d.id)).size).toBe(93);
    for (const diagram of textbookFigures) {
      if (diagram.kind === 'image') {
        expect(diagram.source, `${diagram.id} crop needs a printed-page source`).toBeDefined();
        continue;
      }
      if (VERIFIED_TEXTBOOK_FIGURES.includes(diagram.id)) continue;
      expect(diagram.kind, `${diagram.id} must stay a reference placeholder`).toBe('reference');
    }
  });
});

describe('Lesson 2 — authored material never displaces the source', () => {
  const lesson = allLessons[1]!.lesson;

  it('keeps all eleven verbatim steps, unchanged and in printed order', () => {
    const sourceIds = lesson.steps.filter((s) => s.origin === 'source').map((s) => s.id);
    expect(sourceIds).toEqual(LESSON_2_SOURCE_STEP_IDS);
  });

  it('interleaves eight authored steps without reordering the source', () => {
    // The eighth authored step is the Lesson 2 student notebook, appended after
    // the recap; the eleven printed steps keep their order below.
    expect(lesson.steps.filter((s) => s.origin === 'authored')).toHaveLength(8);
    expect(lesson.steps).toHaveLength(19);
  });

  it('still contains every checked verbatim sentence, character for character', () => {
    const haystack = lesson.steps
      .filter((step) => step.origin === 'source')
      .flatMap((step) => [
        step.title,
        ...(step.kicker ? [step.kicker] : []),
        ...collectStrings(step.blocks),
      ]);
    for (const sentence of LESSON_2_VERBATIM_CORPUS) {
      expect(haystack, `verbatim sentence lost: ${sentence}`).toContain(sentence);
    }
  });

  it('labels every authored teaching step', () => {
    for (const step of lesson.steps) {
      if (step.origin !== 'authored') continue;
      expect(step.kicker, `authored step ${step.id} must be badged`).toBe('شرح المنصّة');
    }
  });

  it('reproduces the two squared-paper figures on integer lattice nodes', () => {
    const grids = lesson.steps
      .flatMap((step) => collectDiagrams(step.blocks))
      .filter((diagram) => VERIFIED_TEXTBOOK_FIGURES.includes(diagram.id));
    expect(grids).toHaveLength(2);
    for (const grid of grids) {
      expect(grid.kind).toBe('interactive');
      if (grid.kind !== 'interactive') continue;
      const points = grid.params.points as { x: number; y: number }[];
      expect(points.length).toBeGreaterThan(0);
      for (const point of points) {
        expect(Number.isInteger(point.x), `${grid.id} has a non-lattice x`).toBe(true);
        expect(Number.isInteger(point.y), `${grid.id} has a non-lattice y`).toBe(true);
      }
      // A faithful reproduction of a printed exercise must not hand the answers
      // to the student: no reveal controls on textbook figures.
      expect(grid.params.reveals, `${grid.id} must not reveal answers`).toEqual([]);
    }
  });
});

describe('Lesson 3 — authored material never displaces the source', () => {
  const lesson = allLessons[2]!.lesson;

  it('keeps all sixteen source steps unchanged and in printed order', () => {
    const sourceIds = lesson.steps
      .filter((step) => step.origin === 'source')
      .map((step) => step.id);
    expect(sourceIds).toEqual(LESSON_3_SOURCE_STEP_IDS);
  });

  it('keeps six teaching steps and appends the notebook without reordering the source', () => {
    expect(lesson.steps.filter((step) => step.origin === 'authored')).toHaveLength(7);
    expect(lesson.steps).toHaveLength(23);
    expect(lesson.steps.at(-2)?.id).toBe('teach-03-06-recap');
    expect(lesson.steps.at(-1)?.id).toBe('lesson-03-student-notebook');
  });

  it('still contains every checked sentence from pages 11–16 character for character', () => {
    const haystack = lesson.steps
      .filter((step) => step.origin === 'source')
      .flatMap((step) => [
        step.title,
        ...(step.kicker ? [step.kicker] : []),
        ...collectStrings(step.blocks),
      ]);
    for (const sentence of LESSON_3_VERBATIM_CORPUS) {
      expect(haystack, `Lesson 3 source sentence lost: ${sentence}`).toContain(sentence);
    }
  });

  it('labels every platform-written step and every platform-made figure', () => {
    for (const step of lesson.steps) {
      if (step.origin !== 'authored') continue;
      expect(step.kicker).toBe('شرح المنصّة');
      for (const diagram of collectDiagrams(step.blocks)) {
        expect(diagram.origin, diagram.id).toBe('authored');
      }
    }
  });

  it('uses the 22 source-crop figures with page metadata and per-page coverage', () => {
    const figures = lesson.steps
      .flatMap((step) => collectDiagrams(step.blocks))
      .filter((diagram) => diagram.origin === 'textbook');
    expect(figures).toHaveLength(22);

    const perPage = new Map<number, number>();
    for (const figure of figures) {
      expect(figure.kind, figure.id).toBe('image');
      if (figure.kind !== 'image') continue;
      expect(figure.source, figure.id).toBeDefined();
      expect(figure.src).toMatch(/^diagrams\/unit-01\/lesson-03\/[^/]+\.png$/);
      const page = figure.source?.page;
      expect(typeof page, `${figure.id} page metadata`).toBe('number');
      if (typeof page !== 'number') continue;
      perPage.set(page, (perPage.get(page) ?? 0) + 1);
    }
    expect([...perPage.entries()].sort(([a], [b]) => a - b)).toEqual([
      [11, 3],
      [12, 5],
      [13, 3],
      [14, 4],
      [15, 3],
      [16, 4],
    ]);
  });

  it('keeps the p.15 square model geometrically consistent with the printed translation', () => {
    const step = lesson.steps.find((candidate) => candidate.id === 'step-11-square-application')!;
    const figure = collectDiagrams(step.blocks).find(
      (diagram) => diagram.id === 'auth-03-square-application-construction',
    );
    expect(figure?.kind).toBe('interactive');
    if (!figure || figure.kind !== 'interactive') return;
    const elements = figure.params.elements as {
      kind: string;
      at?: [number, number];
      label?: string;
    }[];
    const point = (label: string) =>
      elements.find((element) => element.kind === 'point' && element.label === label)?.at;
    expect(point('A′')).toEqual(point('B'));
    expect(point('D′')).toEqual(point('C'));
    const pairs: [string, string][] = [
      ['A', 'A′'],
      ['B', 'B′'],
      ['C', 'C′'],
      ['D', 'D′'],
    ];
    for (const [source, image] of pairs) {
      const original = point(source)!;
      const translated = point(image)!;
      expect(translated[0] - original[0]).toBe(3);
      expect(translated[1] - original[1]).toBe(0);
    }
  });

  it('follows the p.16 scan for Practice ④ names, direction, and correct attempt', () => {
    const step = lesson.steps.find((candidate) => candidate.id === 'step-16-practice-four')!;
    const sourceText = collectStrings(step.blocks).join(' ');
    expect(sourceText).toContain('عدنان وغسان وعصام');
    expect(sourceText).toContain('ينقل $B$ إلى $A$');
    expect(sourceText).not.toContain('شاكر');

    const answer = lesson.teacherResources!.textbookSolutions.find(
      (item) => item.id === 'l3-sol-p16-ex4-1',
    )!;
    expect(collectStrings(answer.blocks).join(' ')).toContain('رسم غسان هو الشكل ③');
  });

  it('keeps the p.16 student starter at the givens, with no translated answer points', () => {
    const step = lesson.steps.find((candidate) => candidate.id === 'step-14-practice-two')!;
    const figure = collectDiagrams(step.blocks).find(
      (diagram) => diagram.id === 'auth-03-practice-two-givens',
    );
    expect(figure?.origin).toBe('authored');
    expect(figure?.kind).toBe('interactive');
    if (!figure || figure.kind !== 'interactive') return;
    const elements = figure.params.elements as { kind: string; label?: string }[];
    const labels = elements
      .filter((element) => element.kind === 'point')
      .map((element) => element.label);
    expect(labels).toEqual(expect.arrayContaining(['A', 'B', 'C', 'E']));
    expect(labels).not.toContain('B′');
    expect(labels).not.toContain('E′');
    expect(elements.some((element) => element.kind === 'arrow')).toBe(false);
  });
});

describe('final assessment', () => {
  const assessment = allLessons[0]!.lesson.assessment;

  it('exists and has exactly ten questions', () => {
    expect(assessment).toBeDefined();
    expect(assessment!.questions).toHaveLength(10);
  });

  it('has unique question ids and a valid correct answer for each', () => {
    const ids = assessment!.questions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const question of assessment!.questions) {
      if (question.type === 'multiple-choice') {
        const choiceIds = question.choices.map((c) => c.id);
        expect(new Set(choiceIds).size, `duplicate choice id in ${question.id}`).toBe(
          choiceIds.length,
        );
        expect(choiceIds, `${question.id} has no valid correct choice`).toContain(
          question.correctChoiceId,
        );
      }
    }
  });

  it('gives Lessons 2 and 3 final assessments of twelve questions each', () => {
    const lesson02 = allLessons[1]!.lesson.assessment;
    const lesson03 = allLessons[2]!.lesson.assessment;
    expect(lesson02).toBeDefined();
    expect(lesson03).toBeDefined();
    expect(lesson02!.questions).toHaveLength(12);
    expect(lesson03!.questions).toHaveLength(12);
  });

  it('gives every lesson assessment a unique id', () => {
    const ids = allLessons.map(({ lesson }) => lesson.assessment?.id).filter(Boolean);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('mixes question types rather than using a single format', () => {
    for (const { lesson } of allLessons) {
      if (!lesson.assessment) continue;
      const types = new Set(lesson.assessment.questions.map((q) => q.type));
      expect(types.size, `lesson ${lesson.id}`).toBeGreaterThanOrEqual(3);
    }
  });

  it('tags every question with the skill it assesses', () => {
    for (const question of allQuestions()) {
      expect(question.skill, `question ${question.id} has no skill tag`).toBeTruthy();
    }
  });

  it('carries a teacher-only explanation for every question', () => {
    for (const question of allQuestions()) {
      expect(question.explanation, `question ${question.id} has no answer key`).toBeDefined();
      expect(question.explanation!.length).toBeGreaterThan(0);
    }
  });

  it('isolates all notation in the questions students read', () => {
    for (const question of allQuestions()) {
      for (const text of collectStrings(question.prompt)) {
        expect(hasUnisolatedNotation(text), `unisolated notation: ${text}`).toBe(false);
      }
    }
  });
});

describe('teacher resources', () => {
  const lesson01Resources = allLessons[0]!.lesson.teacherResources;
  const lesson02Resources = allLessons[1]!.lesson.teacherResources;
  const lesson03Resources = allLessons[2]!.lesson.teacherResources;

  it('solves every printed question of Lesson 1', () => {
    expect(lesson01Resources).toBeDefined();
    // Six ordinary activity prompts are now worked in the student lesson.
    // Teacher Area retains six strip prompts, four panels in one prompt,
    // one lattice prompt, and two semicircle prompts (10 solution records).
    expect(lesson01Resources!.textbookSolutions.length).toBe(10);
  });

  it('solves every printed question of Lesson 2', () => {
    expect(lesson02Resources).toBeDefined();
    // 3 + 2 + 2 + 3 + 3 + 4 = 17 printed prompts across pages 8–10.
    expect(lesson02Resources!.textbookSolutions.length).toBe(17);
  });

  it('solves every printed branch of Lesson 3 with page-matched teacher records', () => {
    expect(lesson03Resources).toBeDefined();
    // Split the p.11 figures, p.12 shapes, and p.15 grids into branch-matched
    // records: 9 on p.11, 3 on p.12, 4 on p.15, and 12 on p.16 (28 total).
    const solutions = lesson03Resources!.textbookSolutions;
    expect(solutions).toHaveLength(28);
    const perPage = new Map<number, number>();
    for (const item of solutions) {
      const page = Number(item.reference.match(/صفحة (\d+)/)?.[1]);
      perPage.set(page, (perPage.get(page) ?? 0) + 1);
    }
    expect([...perPage.entries()].sort(([a], [b]) => a - b)).toEqual([
      [11, 9],
      [12, 3],
      [15, 4],
      [16, 12],
    ]);
    const ids = new Set(solutions.map((item) => item.id));
    for (const id of [
      'l3-sol-p11-conjecture-q1-fig1',
      'l3-sol-p11-conjecture-q1-fig2',
      'l3-sol-p11-conjecture-q2-fig1',
      'l3-sol-p11-conjecture-q2-fig2',
      'l3-sol-p12-shape-segment',
      'l3-sol-p12-shape-ray',
      'l3-sol-p12-shape-circle',
      'l3-sol-p15-check-draw-parallel',
      'l3-sol-p15-check-draw-perpendicular',
      'l3-sol-p15-check-parallel-fill',
      'l3-sol-p15-check-perpendicular-fill',
      'l3-sol-p16-ex4-1',
      'l3-sol-p16-ex4-2',
    ]) {
      expect(ids, `missing branch solution ${id}`).toContain(id);
    }
  });

  it('reproduces each printed question verbatim inside its solution', () => {
    for (const { lesson } of allLessons) {
      const printed = new Set<string>();
      for (const step of lesson.id === 'lesson-01-translation-and-properties'
        ? lesson01TeacherSteps
        : lesson.steps) {
        if (step.origin !== 'source') continue;
        for (const block of step.blocks) {
          if (block.type === 'questionGroup') {
            for (const item of block.items) printed.add(item.text);
          }
        }
      }
      const solved = new Set(lesson.teacherResources!.textbookSolutions.map((s) => s.question));
      // Unit 2 solutions are platform-derived teaching resources, not a
      // verbatim printed answer key. Their questions group source items, so
      // they are audited separately from the exact-match lessons below.
      if (
        lesson.id === 'lesson-12-unit-two-exercises' ||
        lesson.id === 'lesson-17-unit-three-exercises'
      ) {
        expect(lesson.teacherResources!.textbookSolutions.length).toBeGreaterThan(0);
        continue;
      }
      for (const question of printed) {
        expect(solved, `no teacher solution for: ${question}`).toContain(question);
      }
    }
  });

  it('resolves the earlier Lesson 1 source limitations using the newly supplied pages', () => {
    const flagged = lesson01Resources!.textbookSolutions.filter((s) => s.limitation);
    expect(flagged).toEqual([]);
  });

  it('flags exactly the Lesson 2 solutions that lean on an unreadable figure', () => {
    // Lesson 2's grids were reproduced from verified coordinates, so only the
    // two blank-sheet activity questions still depend on a `reference` figure.
    const flagged = lesson02Resources!.textbookSolutions.filter((s) => s.limitation);
    expect(flagged.map((s) => s.id)).toEqual(['sol-p8-a2-q1', 'sol-p8-a2-q2']);
  });

  it('never presents the derived solutions as printed textbook answers', () => {
    for (const { lesson } of allLessons) {
      const notes = collectStrings(lesson.teacherResources!.notes).join(' ');
      expect(notes, `lesson ${lesson.id}`).toContain('لا تتضمّن أي إجابات مطبوعة');
    }
  });
});
