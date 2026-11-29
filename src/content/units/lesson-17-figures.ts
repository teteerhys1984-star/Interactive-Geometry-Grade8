import type { ConstructedDiagram, ContentBlock, SourceRef } from '../schema';
import type { FigureSpec, FigureTone, LabelPlace, XY } from '@/lib/geometryFigure';
import { distXY, lineIntersection, midPoint, unitVec } from './lesson-10-geometry';
import { perpendicularBisector } from './lesson-13-geometry';
import { exerciseSource } from './lesson-17-questions';

/**
 * ============================================================================
 *  الوحدة الثالثة — «تمارين الوحدة الثالثة» · THE FIGURES
 * ============================================================================
 *
 *  Two families only:
 *
 *    • GIVEN figures (`origin: 'authored'`) — schematic redraws of the figures
 *      the exercise page prints. They carry the givens and nothing else: no
 *      centre that the question asks the student to find, no constructed line,
 *      no conclusion.
 *    • SOLUTION figures (`lesson-17-solution-figures.ts`) — one per solution
 *      that needs a construction to be readable. They live only inside the
 *      Teacher Area records, never in a student step.
 *
 *  Every coordinate is COMPUTED (midpoints, perpendicular feet, intersections,
 *  circumcentres, incentres, reflections), so a printed relation — a right
 *  angle, an equality, a concurrency, the 2:1 centroid ratio — is a fact of the
 *  drawing rather than an eyeballed resemblance. `lesson-17-figures.test.ts`
 *  re-measures the exported scenes through the real `readFigureSpec` guard.
 *
 *  Captions say what the drawing is: a schematic redraw, not a measured
 *  reproduction of the page.
 * ============================================================================
 */

export const CAPTION_SCHEMATIC =
  'رسم تعليمي من إعداد المنصّة — الشكل تخطيطي غير مقيّس، والعلاقات الهندسية المعلَّمة فيه محقَّقة بالحساب.';

/* -------------------------------------------------------------------------- */
/*  Geometry helpers                                                           */
/* -------------------------------------------------------------------------- */

/** Foot of the perpendicular from `p` to the line `(a b)`. */
export function footOnLine(p: XY, a: XY, b: XY): XY {
  const ab: XY = [b[0] - a[0], b[1] - a[1]];
  const lengthSquared = ab[0] * ab[0] + ab[1] * ab[1];
  const t = ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / lengthSquared;
  return [a[0] + ab[0] * t, a[1] + ab[1] * t];
}

/** Reflection of `p` in the line `(a b)`. */
export function reflectOverLine(p: XY, a: XY, b: XY): XY {
  const foot = footOnLine(p, a, b);
  return [2 * foot[0] - p[0], 2 * foot[1] - p[1]];
}

/** Reflection of `p` in the point `o`. */
export function reflectOverPoint(p: XY, o: XY): XY {
  return [2 * o[0] - p[0], 2 * o[1] - p[1]];
}

/** Orthocentre: intersection of the altitudes from A and from B. */
export function orthocentreOf(t: { A: XY; B: XY; C: XY }): XY {
  const footA = footOnLine(t.A, t.B, t.C);
  const footB = footOnLine(t.B, t.A, t.C);
  return lineIntersection(t.A, footA, t.B, footB);
}

/** Incentre: the barycentre weighted by the opposite side lengths. */
export function incentreOf(t: { A: XY; B: XY; C: XY }): XY {
  const a = distXY(t.B, t.C);
  const b = distXY(t.C, t.A);
  const c = distXY(t.A, t.B);
  const total = a + b + c;
  return [
    (a * t.A[0] + b * t.B[0] + c * t.C[0]) / total,
    (a * t.A[1] + b * t.B[1] + c * t.C[1]) / total,
  ];
}

/** A point on the ray `[from, to)` at `distance` from `from`. */
export function rayPoint(from: XY, to: XY, distance: number): XY {
  const dir = unitVec(from, to);
  return [from[0] + dir[0] * distance, from[1] + dir[1] * distance];
}

/** The midpoint of the side opposite `vertex` in a triangle. */
export function oppositeMidpoint(t: { A: XY; B: XY; C: XY }, vertex: 'A' | 'B' | 'C'): XY {
  if (vertex === 'A') return midPoint(t.B, t.C);
  if (vertex === 'B') return midPoint(t.A, t.C);
  return midPoint(t.A, t.B);
}

/* -------------------------------------------------------------------------- */
/*  Figure-element builders (the established Lesson 13 vocabulary)             */
/* -------------------------------------------------------------------------- */

export const point = (
  at: XY,
  label: string,
  place: LabelPlace = 'n',
  tone: FigureTone = 'ink',
  dot = true,
): NonNullable<FigureSpec['points']>[number] => ({ at, label, place, tone, dot });

export const segment = (
  from: XY,
  to: XY,
  options: {
    tone?: FigureTone;
    dashed?: boolean;
    ticks?: 1 | 2 | 3;
    arrow?: boolean;
  } = {},
): NonNullable<FigureSpec['segments']>[number] => ({ from, to, ...options });

export const circleEl = (
  at: XY,
  r: number,
  options: { tone?: FigureTone; dashed?: boolean } = {},
): NonNullable<FigureSpec['circles']>[number] => ({ at, r, ...options });

export const arcEl = (
  at: XY,
  r: number,
  from: number,
  to: number,
  options: { tone?: FigureTone; dashed?: boolean; arrow?: boolean } = {},
): NonNullable<FigureSpec['arcs']>[number] => ({ at, r, from, to, ...options });

/** A right-angle square at `at`, opening between the two given directions. */
export const rightAngle = (
  at: XY,
  dirA: XY,
  dirB: XY,
  tone: FigureTone = 'mark',
): NonNullable<FigureSpec['angles']>[number] => ({
  at,
  from: [at[0] + dirA[0], at[1] + dirA[1]],
  to: [at[0] + dirB[0], at[1] + dirB[1]],
  right: true,
  tone,
});

/** An angle arc between the rays `at → from` and `at → to`. */
export const angleMark = (
  at: XY,
  from: XY,
  to: XY,
  options: {
    label?: string;
    ticks?: 1 | 2 | 3;
    radius?: number;
    tone?: FigureTone;
  } = {},
): NonNullable<FigureSpec['angles']>[number] => ({
  at,
  from,
  to,
  ...options,
});

export const label = (
  at: XY,
  text: string,
  options: {
    tone?: FigureTone;
    anchor?: 'start' | 'middle' | 'end';
    away?: XY;
    size?: number;
  } = {},
): NonNullable<FigureSpec['texts']>[number] => ({
  at,
  text,
  tone: options.tone ?? 'given',
  anchor: options.anchor ?? 'middle',
  ltr: true,
  ...(options.away ? { away: options.away } : {}),
  ...(options.size ? { size: options.size } : {}),
});

export type FigureBody = Omit<FigureSpec, 'viewBox'>;

/**
 * Grow the drawing window until every mark sits inside it.
 * Copied from Lesson 13 for the same reason: a hand-tuned viewBox clips.
 */
export function fitViewBox(spec: FigureBody, pad = 0.5): FigureSpec {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  const add = (x: number, y: number): void => {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  };

  for (const frame of spec.frames ?? []) {
    add(frame.x, frame.y);
    add(frame.x + frame.w, frame.y + frame.h);
  }
  for (const polygon of spec.polygons ?? []) {
    for (const p of polygon.points) add(p[0], p[1]);
  }
  for (const item of spec.segments ?? []) {
    add(item.from[0], item.from[1]);
    add(item.to[0], item.to[1]);
  }
  for (const circle of spec.circles ?? []) {
    add(circle.at[0] - circle.r, circle.at[1] - circle.r);
    add(circle.at[0] + circle.r, circle.at[1] + circle.r);
  }
  for (const arc of spec.arcs ?? []) {
    const sweep = (((arc.to - arc.from) % 360) + 360) % 360 || 360;
    const steps = 12;
    for (let index = 0; index <= steps; index += 1) {
      const angle = ((arc.from + (sweep * index) / steps) * Math.PI) / 180;
      add(arc.at[0] + arc.r * Math.cos(angle), arc.at[1] + arc.r * Math.sin(angle));
    }
  }
  for (const p of spec.points ?? []) add(p.at[0], p.at[1]);
  for (const text of spec.texts ?? []) {
    const half = 0.34 * text.text.length;
    add(text.at[0] - half, text.at[1] - 0.8);
    add(text.at[0] + half, text.at[1] + 0.9);
  }

  if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
    return { ...spec, viewBox: { x: 0, y: 0, w: 1, h: 1 } };
  }

  return {
    ...spec,
    viewBox: {
      x: minX - pad,
      y: minY - pad,
      w: maxX - minX + 2 * pad,
      h: maxY - minY + 2 * pad,
    },
  };
}

export function figureBlockOf(
  meta: { id: string; alt: string; caption: string; source?: SourceRef },
  rawSpec: FigureBody,
): ContentBlock {
  const spec = fitViewBox(rawSpec, rawSpec.frames ? 0.55 : 0.45);
  const diagram: ConstructedDiagram = {
    kind: 'constructed',
    origin: 'authored',
    id: meta.id,
    renderer: 'midline-figure',
    alt: meta.alt,
    caption: meta.caption,
    ...(meta.source ? { source: meta.source } : {}),
    construction: spec as unknown as Record<string, unknown>,
  };
  return { type: 'figure', diagram };
}

/** Extract the FigureSpec from a figure block (used by the tests). */
export function specOf(block: ContentBlock): FigureSpec {
  if (block.type !== 'figure' || block.diagram.kind !== 'constructed') {
    throw new Error('specOf expects a constructed figure block');
  }
  return block.diagram.construction as unknown as FigureSpec;
}

/* -------------------------------------------------------------------------- */
/*  G1 — Q1 ⑧: the two printed altitudes meeting at F                          */
/* -------------------------------------------------------------------------- */

const Q1_ALTITUDE_TRIANGLE = {
  A: [1, 5.6] as XY,
  B: [-2.6, 0] as XY,
  C: [4.8, 0] as XY,
};

const Q1_ALTITUDE_SCENE = (() => {
  const { A, B, C } = Q1_ALTITUDE_TRIANGLE;
  const footB = footOnLine(B, A, C);
  const footC = footOnLine(C, A, B);
  const F = lineIntersection(B, footB, C, footC);
  return { A, B, C, footB, footC, F };
})();

export const fig17Q1Altitudes: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-q1-altitudes',
    alt: 'المثلث $ABC$، والارتفاعان المرسومان من $B$ و $C$ مرسومان بالأحمر، بعلامتَي زاوية قائمة عند قدميهما، ويتقاطعان في النقطة $F$، والقطعة $[AF]$ مرسومة أيضاً.',
    caption:
      'الشكل المطبوع للبند ⑧ من السؤال 1 — أُعيد بناؤه من المعطيات الهندسية. ' + CAPTION_SCHEMATIC,
    source: exerciseSource(1, 'شكل البند ⑧: ارتفاعان ونقطة تقاطعهما.'),
  },
  {
    segments: [
      segment(Q1_ALTITUDE_SCENE.A, Q1_ALTITUDE_SCENE.B),
      segment(Q1_ALTITUDE_SCENE.B, Q1_ALTITUDE_SCENE.C),
      segment(Q1_ALTITUDE_SCENE.C, Q1_ALTITUDE_SCENE.A),
      segment(Q1_ALTITUDE_SCENE.B, Q1_ALTITUDE_SCENE.footB, { tone: 'image' }),
      segment(Q1_ALTITUDE_SCENE.C, Q1_ALTITUDE_SCENE.footC, { tone: 'image' }),
      segment(Q1_ALTITUDE_SCENE.A, Q1_ALTITUDE_SCENE.F, { tone: 'aux' }),
    ],
    angles: [
      rightAngle(
        Q1_ALTITUDE_SCENE.footB,
        unitVec(Q1_ALTITUDE_SCENE.footB, Q1_ALTITUDE_SCENE.C),
        unitVec(Q1_ALTITUDE_SCENE.footB, Q1_ALTITUDE_SCENE.B),
      ),
      rightAngle(
        Q1_ALTITUDE_SCENE.footC,
        unitVec(Q1_ALTITUDE_SCENE.footC, Q1_ALTITUDE_SCENE.A),
        unitVec(Q1_ALTITUDE_SCENE.footC, Q1_ALTITUDE_SCENE.C),
      ),
    ],
    points: [
      point(Q1_ALTITUDE_SCENE.A, 'A', 'nw'),
      point(Q1_ALTITUDE_SCENE.B, 'B', 'sw'),
      point(Q1_ALTITUDE_SCENE.C, 'C', 'se'),
      point(Q1_ALTITUDE_SCENE.F, 'F', 's'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  G2 — Q1 ⑨: the two printed medians meeting at F                           */
/* -------------------------------------------------------------------------- */

const Q1_MEDIAN_TRIANGLE = {
  A: [0.6, 5.2] as XY,
  B: [-3, 0] as XY,
  C: [5.4, 0] as XY,
};

const Q1_MEDIAN_SCENE = (() => {
  const { A, B, C } = Q1_MEDIAN_TRIANGLE;
  const midAB = midPoint(A, B);
  const midAC = midPoint(A, C);
  const F: XY = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  return { A, B, C, midAB, midAC, F };
})();

export const fig17Q1Medians: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-q1-medians',
    alt: 'المثلث $ABC$، وعلامتا تساوٍ على نصفَي $[AB]$ وعلامتا تساوٍ مزدوجتان على نصفَي $[AC]$، والقطعتان من $B$ إلى منتصف $[AC]$ ومن $C$ إلى منتصف $[AB]$ مرسومتان بالأحمر وتتقاطعان في $F$، والقطعة $[AF]$ مرسومة.',
    caption:
      'الشكل المطبوع للبند ⑨ من السؤال 1 — أُعيد بناؤه من المعطيات الهندسية. ' + CAPTION_SCHEMATIC,
    source: exerciseSource(1, 'شكل البند ⑨: متوسطان ونقطة تقاطعهما.'),
  },
  {
    segments: [
      segment(Q1_MEDIAN_SCENE.A, Q1_MEDIAN_SCENE.B),
      segment(Q1_MEDIAN_SCENE.B, Q1_MEDIAN_SCENE.C),
      segment(Q1_MEDIAN_SCENE.C, Q1_MEDIAN_SCENE.A),
      segment(Q1_MEDIAN_SCENE.A, Q1_MEDIAN_SCENE.midAB, { ticks: 1 }),
      segment(Q1_MEDIAN_SCENE.midAB, Q1_MEDIAN_SCENE.B, { ticks: 1 }),
      segment(Q1_MEDIAN_SCENE.A, Q1_MEDIAN_SCENE.midAC, { ticks: 2 }),
      segment(Q1_MEDIAN_SCENE.midAC, Q1_MEDIAN_SCENE.C, { ticks: 2 }),
      segment(Q1_MEDIAN_SCENE.B, Q1_MEDIAN_SCENE.midAC, { tone: 'image' }),
      segment(Q1_MEDIAN_SCENE.C, Q1_MEDIAN_SCENE.midAB, { tone: 'image' }),
      segment(Q1_MEDIAN_SCENE.A, Q1_MEDIAN_SCENE.F, { tone: 'aux' }),
    ],
    points: [
      point(Q1_MEDIAN_SCENE.A, 'A', 'n'),
      point(Q1_MEDIAN_SCENE.B, 'B', 'sw'),
      point(Q1_MEDIAN_SCENE.C, 'C', 'se'),
      point(Q1_MEDIAN_SCENE.F, 'F', 's'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  G3 — Q2 ⑦: the printed angle figure, reconstructed from its own values     */
/* -------------------------------------------------------------------------- */

/*
 * Read where the arc is actually drawn — between [BI] and [BC] — the printed
 * figure is consistent. With 92° at A (the whole angle) and 25° + 25° on the
 * two sides of [CI] at C, the triangle has B = 180° − 92° − 50° = 38°. The ray
 * from B making 20° with [BC] meets the bisector of C inside the triangle, so
 * the printed figure marks ∠IBC = 20° and leaves ∠ABI = 18°: (BI) is NOT drawn
 * as the bisector of B, and [AI] is not drawn at all.
 *
 * The scene below is a schematic reconstruction of exactly those printed marks
 * (the values are printed; the drawing is not to scale and adds no datum). It
 * is the same situation the Teacher Area reasons about for item ⑦.
 */
const Q2_SCENE = (() => {
  const B: XY = [0, 0];
  const C: XY = [10, 0];
  const dir = (degrees: number): XY => [
    Math.cos((degrees * Math.PI) / 180),
    Math.sin((degrees * Math.PI) / 180),
  ];
  const ray = (origin: XY, degrees: number): XY => [
    origin[0] + dir(degrees)[0],
    origin[1] + dir(degrees)[1],
  ];
  const A = lineIntersection(B, ray(B, 38), C, ray(C, 130));
  const I = lineIntersection(B, ray(B, 20), C, ray(C, 155));
  return { A, B, C, I };
})();

export const fig17Q2Angles: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-q2-angles',
    alt: 'مثلث $ABC$ والنقطة $I$ داخله، والقطعتان $[BI]$ و $[CI]$ مرسومتان بلون المعطيات المميز؛ الزاوية عند $A$ تحمل $92°$، والزاوية بين $[BI]$ و $[BC]$ تحمل $20°$، والزاويتان على جانبي $[CI]$ تحملان $25°$ و $25°$.',
    caption:
      'إعادة بناء تخطيطية لشكل السؤال 2 ⑦ من قيمه المطبوعة نفسها: $92°$ عند $A$، و$20°$ هي الزاوية بين $[BI]$ و $[BC]$، و$25° + 25°$ على جانبي $[CI]$. هذه القيم متسقة، والزاوية $B$ المشتقة منها $38°$، والزاوية العليا بين $[BA]$ و $[BI]$ تساوي $18°$؛ فالشكل لا يرسم $[AI]$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(
      2,
      'الشكل المطبوع: 92° عند A، و20° بين [BI] و[BC]، و25° + 25° عند C؛ أُعيد بناؤه بهذه القيم نفسها.',
    ),
  },
  {
    segments: [
      segment(Q2_SCENE.A, Q2_SCENE.B),
      segment(Q2_SCENE.B, Q2_SCENE.C),
      segment(Q2_SCENE.C, Q2_SCENE.A),
      segment(Q2_SCENE.B, Q2_SCENE.I, { tone: 'given' }),
      segment(Q2_SCENE.C, Q2_SCENE.I, { tone: 'given' }),
    ],
    angles: [
      angleMark(Q2_SCENE.A, Q2_SCENE.B, Q2_SCENE.C, { label: '92°', radius: 1.15 }),
      angleMark(Q2_SCENE.B, Q2_SCENE.C, Q2_SCENE.I, { label: '20°', radius: 1.5 }),
      angleMark(Q2_SCENE.C, Q2_SCENE.B, Q2_SCENE.I, { label: '25°', radius: 1.15, ticks: 1 }),
      angleMark(Q2_SCENE.C, Q2_SCENE.I, Q2_SCENE.A, { label: '25°', radius: 1.15, ticks: 1 }),
    ],
    points: [
      point(Q2_SCENE.A, 'A', 'n'),
      point(Q2_SCENE.B, 'B', 'sw'),
      point(Q2_SCENE.C, 'C', 'se'),
      point(Q2_SCENE.I, 'I', 'n', 'given'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  G4 — Q5: the printed right triangles and F                                 */
/* -------------------------------------------------------------------------- */

const Q5_SCENE = (() => {
  const B: XY = [0, 0];
  const C: XY = [7.4, 0];
  const A: XY = [0, 5.4];
  const E: XY = [-3.6, 0];
  const D = footOnLine(E, A, C);
  const F = lineIntersection(A, B, E, D);
  return { A, B, C, D, E, F };
})();

export const fig17Q5: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-q5-triangle',
    alt: 'المثلث $ABC$ القائم في $B$، والنقطة $D$ على $[AC]$ حيث $ADE$ قائم في $D$، والنقاط $C$ و $B$ و $E$ على استقامة واحدة، والقطعة $[ED]$ تقطع $[BA]$ في $F$، وعلامتا زاوية قائمة عند $B$ وعند $D$.',
    caption: 'الشكل المطبوع للسؤال 5 — أُعيد بناؤه من المعطيات. ' + CAPTION_SCHEMATIC,
    source: exerciseSource(5, 'الشكل المطبوع: مثلثان قائمان وF نقطة تقاطع.'),
  },
  {
    segments: [
      segment(Q5_SCENE.A, Q5_SCENE.B),
      segment(Q5_SCENE.B, Q5_SCENE.C),
      segment(Q5_SCENE.C, Q5_SCENE.A),
      segment(Q5_SCENE.B, Q5_SCENE.E),
      segment(Q5_SCENE.E, Q5_SCENE.D),
      segment(Q5_SCENE.D, Q5_SCENE.A),
    ],
    angles: [
      rightAngle(Q5_SCENE.B, unitVec(Q5_SCENE.B, Q5_SCENE.A), unitVec(Q5_SCENE.B, Q5_SCENE.C)),
      rightAngle(Q5_SCENE.D, unitVec(Q5_SCENE.D, Q5_SCENE.A), unitVec(Q5_SCENE.D, Q5_SCENE.E)),
    ],
    points: [
      point(Q5_SCENE.A, 'A', 'nw'),
      point(Q5_SCENE.B, 'B', 'se'),
      point(Q5_SCENE.C, 'C', 'e'),
      point(Q5_SCENE.D, 'D', 'ne'),
      point(Q5_SCENE.E, 'E', 'w'),
      point(Q5_SCENE.F, 'F', 'nw', 'ink', false),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  G5 — Q10: the printed parallelogram and M                                  */
/* -------------------------------------------------------------------------- */

const Q10_SCENE = (() => {
  const A: XY = [0, 0];
  const B: XY = [6.4, 0];
  const C: XY = [7.8, 3.4];
  const D: XY = [1.4, 3.4];
  const O = midPoint(A, C);
  const M: XY = [-0.9, 5.6];
  return { A, B, C, D, O, M };
})();

export const fig17Q10: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-q10-parallelogram',
    alt: 'متوازي الأضلاع $ABCD$ ومركزه $O$، والنقطة $M$ خارجه أعلى اليسار، والقطرآن $[AC]$ و $[BD]$ مرسومان بالأحمر، وكذلك $[MA]$ و $[MC]$ و $[MO]$.',
    caption: 'الشكل المطبوع للسؤال 10 — أُعيد بناؤه. ' + CAPTION_SCHEMATIC,
    source: exerciseSource(10, 'الشكل المطبوع: متوازي أضلاع وM خارجه.'),
  },
  {
    segments: [
      segment(Q10_SCENE.A, Q10_SCENE.B),
      segment(Q10_SCENE.B, Q10_SCENE.C),
      segment(Q10_SCENE.C, Q10_SCENE.D),
      segment(Q10_SCENE.D, Q10_SCENE.A),
      segment(Q10_SCENE.A, Q10_SCENE.C, { tone: 'image' }),
      segment(Q10_SCENE.B, Q10_SCENE.D, { tone: 'image' }),
      segment(Q10_SCENE.M, Q10_SCENE.A, { tone: 'image' }),
      segment(Q10_SCENE.M, Q10_SCENE.C, { tone: 'image' }),
      segment(Q10_SCENE.M, Q10_SCENE.O, { tone: 'image' }),
    ],
    points: [
      point(Q10_SCENE.A, 'A', 'sw'),
      point(Q10_SCENE.B, 'B', 'se'),
      point(Q10_SCENE.C, 'C', 'ne'),
      point(Q10_SCENE.D, 'D', 'nw'),
      point(Q10_SCENE.O, 'O', 's'),
      point(Q10_SCENE.M, 'M', 'nw'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  G6 — Q14: the printed figure with O on the bisectors                       */
/* -------------------------------------------------------------------------- */

const Q14_SCENE = (() => {
  const A: XY = [3, 6.2];
  const B: XY = [-3, 0];
  const C: XY = [7.4, 0];
  const O = incentreOf({ A, B, C });
  return { A, B, C, O };
})();

export const fig17Q14: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-q14-incenter',
    alt: 'المثلث $ABC$، والنقطة $O$ داخله، والقطعتان $[BO]$ و $[CO]$ مرسومتان بالأحمر؛ وعند $B$ قوسان متساويان على جانبي $[BO]$، وعند $C$ قوسان متساويان على جانبي $[CO]$.',
    caption:
      'الشكل المطبوع للسؤال 14 — أُعيد بناؤه؛ القوسان في كل رأس يحملان عدد الأقواس نفسه في النصفين، كما في المطبوع. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(14, 'الشكل المطبوع: O داخل المثلث على منصفي زاويتَي B وC.'),
  },
  {
    segments: [
      segment(Q14_SCENE.A, Q14_SCENE.B),
      segment(Q14_SCENE.B, Q14_SCENE.C),
      segment(Q14_SCENE.C, Q14_SCENE.A),
      segment(Q14_SCENE.B, Q14_SCENE.O, { tone: 'image' }),
      segment(Q14_SCENE.C, Q14_SCENE.O, { tone: 'image' }),
    ],
    angles: [
      angleMark(Q14_SCENE.B, Q14_SCENE.A, Q14_SCENE.O, { ticks: 1 }),
      angleMark(Q14_SCENE.B, Q14_SCENE.O, Q14_SCENE.C, { ticks: 1 }),
      angleMark(Q14_SCENE.C, Q14_SCENE.B, Q14_SCENE.O, { ticks: 2 }),
      angleMark(Q14_SCENE.C, Q14_SCENE.O, Q14_SCENE.A, { ticks: 2 }),
    ],
    points: [
      point(Q14_SCENE.A, 'A', 'n'),
      point(Q14_SCENE.B, 'B', 'sw'),
      point(Q14_SCENE.C, 'C', 'se'),
      point(Q14_SCENE.O, 'O', 'n'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  G7 — Q17: the printed triangle and its three medians                       */
/* -------------------------------------------------------------------------- */

const Q17_SCENE = (() => {
  const M: XY = [-1.2, 4.8];
  const N: XY = [0, 0];
  const P: XY = [5, 0];
  const I = midPoint(N, P);
  const J = midPoint(M, P);
  const K = midPoint(M, N);
  const G: XY = [(M[0] + N[0] + P[0]) / 3, (M[1] + N[1] + P[1]) / 3];
  return { M, N, P, I, J, K, G };
})();

export const fig17Q17: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-q17-medians',
    alt: 'المثلث $MNP$ ومتوسطاته الثلاثة $[MI]$ و $[NJ]$ و $[PK]$ مرسومة بالأحمر ومتقاطعة في $G$، حيث $I$ منتصف $[NP]$ و $J$ منتصف $[MP]$ و $K$ منتصف $[MN]$.',
    caption: 'الشكل المطبوع للسؤال 17 — أُعيد بناؤه. ' + CAPTION_SCHEMATIC,
    source: exerciseSource(17, 'الشكل المطبوع: متوسطات مثلث MNP.'),
  },
  {
    segments: [
      segment(Q17_SCENE.M, Q17_SCENE.N),
      segment(Q17_SCENE.N, Q17_SCENE.P),
      segment(Q17_SCENE.P, Q17_SCENE.M),
      segment(Q17_SCENE.M, Q17_SCENE.I, { tone: 'image' }),
      segment(Q17_SCENE.N, Q17_SCENE.J, { tone: 'image' }),
      segment(Q17_SCENE.P, Q17_SCENE.K, { tone: 'image' }),
    ],
    points: [
      point(Q17_SCENE.M, 'M', 'nw'),
      point(Q17_SCENE.N, 'N', 'sw'),
      point(Q17_SCENE.P, 'P', 'se'),
      point(Q17_SCENE.I, 'I', 's'),
      point(Q17_SCENE.J, 'J', 'ne'),
      point(Q17_SCENE.K, 'K', 'nw'),
      point(Q17_SCENE.G, 'G', 's'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  G8 — Q19: the printed parallelogram and the two bisectors                  */
/* -------------------------------------------------------------------------- */

const Q19_SCENE = (() => {
  const A: XY = [1.6, 5.4];
  const B: XY = [7.4, 5.4];
  const C: XY = [6.0, 1.9];
  const D: XY = [0.2, 1.9];
  const O = midPoint(A, C);
  const d1 = perpendicularBisector(A, B);
  const d2 = perpendicularBisector(A, D);
  const d1From: XY = [d1.foot[0], d1.foot[1] - 5];
  const d1To: XY = [d1.foot[0], d1.foot[1] + 2.2];
  const d2From: XY = [d2.foot[0] - d2.dir[0] * 4, d2.foot[1] - d2.dir[1] * 4];
  const d2To: XY = [d2.foot[0] + d2.dir[0] * 2.2, d2.foot[1] + d2.dir[1] * 2.2];
  const K = lineIntersection(d1From, d1To, d2From, d2To);
  return { A, B, C, D, O, d1From, d1To, d2From, d2To, K };
})();

export const fig17Q19: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-q19-bisectors',
    alt: 'متوازي الأضلاع $ABCD$ ومركزه $O$، والمستقيمان $(d_1)$ و $(d_2)$ محورا $[AB]$ و $[AD]$ مرسومان بالأحمر، ويتقاطعان في $K$ أسفل الشكل، والقطر $[BD]$ مرسوم.',
    caption:
      'الشكل المطبوع للسؤال 19 — أُعيد بناؤه؛ $(d_1)$ و $(d_2)$ محوران حقيقيان للضلعين. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(19, 'الشكل المطبوع: محورا ضلعين متقاطعان في K.'),
  },
  {
    segments: [
      segment(Q19_SCENE.A, Q19_SCENE.B),
      segment(Q19_SCENE.B, Q19_SCENE.C),
      segment(Q19_SCENE.C, Q19_SCENE.D),
      segment(Q19_SCENE.D, Q19_SCENE.A),
      segment(Q19_SCENE.B, Q19_SCENE.D),
      segment(Q19_SCENE.d1From, Q19_SCENE.d1To, { tone: 'image' }),
      segment(Q19_SCENE.d2From, Q19_SCENE.d2To, { tone: 'image' }),
    ],
    points: [
      point(Q19_SCENE.A, 'A', 'nw'),
      point(Q19_SCENE.B, 'B', 'ne'),
      point(Q19_SCENE.C, 'C', 'se'),
      point(Q19_SCENE.D, 'D', 'sw'),
      point(Q19_SCENE.O, 'O', 'n'),
      point(Q19_SCENE.K, 'K', 's'),
    ],
    texts: [
      label([Q19_SCENE.d1From[0] - 0.9, Q19_SCENE.d1From[1] + 0.4], '(d1)'),
      label([Q19_SCENE.d2From[0], Q19_SCENE.d2From[1] + 0.6], '(d2)'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  G9 — Q21: the printed quadrilateral                                        */
/* -------------------------------------------------------------------------- */

const Q21_SCENE = (() => {
  const A: XY = [0, 4.4];
  const B: XY = [0, 0];
  const D: XY = [5.2, 4.4];
  // C sits on the circle with diameter [BD] (Thales), as the printed right
  // angle at C requires.
  const centre = midPoint(B, D);
  const radius = distXY(centre, B);
  const angle = (-25 * Math.PI) / 180;
  const C: XY = [centre[0] + radius * Math.cos(angle), centre[1] + radius * Math.sin(angle)];
  return { A, B, C, D };
})();

export const fig17Q21: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-q21-quadrilateral',
    alt: 'الشكل الرباعي $ABCD$، وفيه الزاوية $\\widehat{A}$ قائمة والزاوية $\\widehat{C}$ قائمة، وعلامتا الزاويتين القائمتين ظاهرتان عند $A$ وعند $C$.',
    caption:
      'الشكل المطبوع للسؤال 21 — أُعيد بناؤه؛ الزاويتان القائمتان محقَّقتان بالحساب. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(21, 'الشكل المطبوع: رباعي بزاويتين قائمتين متقابلتين.'),
  },
  {
    segments: [
      segment(Q21_SCENE.A, Q21_SCENE.B),
      segment(Q21_SCENE.B, Q21_SCENE.C),
      segment(Q21_SCENE.C, Q21_SCENE.D),
      segment(Q21_SCENE.D, Q21_SCENE.A),
    ],
    angles: [
      rightAngle(Q21_SCENE.A, unitVec(Q21_SCENE.A, Q21_SCENE.B), unitVec(Q21_SCENE.A, Q21_SCENE.D)),
      rightAngle(Q21_SCENE.C, unitVec(Q21_SCENE.C, Q21_SCENE.B), unitVec(Q21_SCENE.C, Q21_SCENE.D)),
    ],
    points: [
      point(Q21_SCENE.A, 'A', 'nw'),
      point(Q21_SCENE.B, 'B', 'sw'),
      point(Q21_SCENE.C, 'C', 'se'),
      point(Q21_SCENE.D, 'D', 'ne'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Exports for the solution figures and the tests                             */
/* -------------------------------------------------------------------------- */

export const L17_GIVEN_FIGURES: readonly { question: number; id: string; block: ContentBlock }[] = [
  { question: 1, id: 'fig-u3e-q1-altitudes', block: fig17Q1Altitudes },
  { question: 1, id: 'fig-u3e-q1-medians', block: fig17Q1Medians },
  { question: 2, id: 'fig-u3e-q2-angles', block: fig17Q2Angles },
  { question: 5, id: 'fig-u3e-q5-triangle', block: fig17Q5 },
  { question: 10, id: 'fig-u3e-q10-parallelogram', block: fig17Q10 },
  { question: 14, id: 'fig-u3e-q14-incenter', block: fig17Q14 },
  { question: 17, id: 'fig-u3e-q17-medians', block: fig17Q17 },
  { question: 19, id: 'fig-u3e-q19-bisectors', block: fig17Q19 },
  { question: 21, id: 'fig-u3e-q21-quadrilateral', block: fig17Q21 },
];

/** Scene variables reused by the solution figures. */
export const L17_SCENES = {
  q1Altitudes: Q1_ALTITUDE_SCENE,
  q1Medians: Q1_MEDIAN_SCENE,
  q5: Q5_SCENE,
  q10: Q10_SCENE,
  q14: Q14_SCENE,
  q17: Q17_SCENE,
  q19: Q19_SCENE,
  q21: Q21_SCENE,
};
