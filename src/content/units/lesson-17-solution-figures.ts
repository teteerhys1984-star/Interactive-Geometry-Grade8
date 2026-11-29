import type { ContentBlock } from '../schema';
import type { XY } from '@/lib/geometryFigure';
import { distXY, lineIntersection, midPoint, sectionPoint, unitVec } from './lesson-10-geometry';
import { bisectorLine, circumcenter, circumradius } from './lesson-13-geometry';
import { exerciseSource } from './lesson-17-questions';
import {
  CAPTION_SCHEMATIC,
  L17_SCENES,
  angleMark,
  circleEl,
  figureBlockOf,
  footOnLine,
  incentreOf,
  label,
  orthocentreOf,
  point,
  rayPoint,
  reflectOverLine,
  reflectOverPoint,
  rightAngle,
  segment,
} from './lesson-17-figures';

/**
 * ============================================================================
 *  الوحدة الثالثة — «تمارين الوحدة الثالثة» · SOLUTION FIGURES
 * ============================================================================
 *
 *  One figure per solution that cannot be read from the text alone. Every one
 *  is `origin: 'authored'`, drawn through the registered `midline-figure`
 *  renderer, and referenced ONLY from `lesson-17-solutions.ts` — so no
 *  construction of an answer can reach a student step.
 *
 *  The givens of the matching question are drawn in ink; the construction the
 *  answer introduces is drawn in `image` / `aux`; every right angle, equality
 *  and concurrence is computed, never placed by eye.
 * ============================================================================
 */

/* -------------------------------------------------------------------------- */
/*  Q3 — the circumcentre of an isosceles triangle lies on the median          */
/* -------------------------------------------------------------------------- */

const Q3 = (() => {
  const S: XY = [3.4, 6.4];
  const R: XY = [-1.4, 0];
  const T: XY = [8.2, 0];
  const M: XY = midPoint(R, T);
  const O: XY = [3.4, 1.4];
  return { S, R, T, M, O, radius: distXY(O, S) };
})();

export const fig17sQ3: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s3-circumcircle',
    alt: 'المثلث $SRT$ المتساوي الساقين في $S$، والقطعة $[SM]$، والنقطة $O$ على $(SM)$، والدائرة التي تمر بالرؤوس الثلاثة ومركزها $O$.',
    caption:
      'حلّ السؤال 3: مركز الدائرة المارة بالرؤوس يقع على محور $[RT]$، وهو في المثلث المتساوي الساقين المستقيم $(SM)$ نفسه. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(3),
  },
  {
    segments: [
      segment(Q3.S, Q3.R),
      segment(Q3.R, Q3.T),
      segment(Q3.T, Q3.S),
      segment(Q3.S, Q3.M, { tone: 'image' }),
      segment(Q3.R, Q3.M, { ticks: 1 }),
      segment(Q3.M, Q3.T, { ticks: 1 }),
    ],
    circles: [circleEl(Q3.O, Q3.radius, { tone: 'aux', dashed: true })],
    angles: [rightAngle(Q3.M, unitVec(Q3.M, Q3.S), unitVec(Q3.M, Q3.T))],
    points: [
      point(Q3.S, 'S', 'n'),
      point(Q3.R, 'R', 'sw'),
      point(Q3.T, 'T', 'se'),
      point(Q3.M, 'M', 's'),
      point(Q3.O, 'O', 'w'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q4 — the well is the circumcentre                                          */
/* -------------------------------------------------------------------------- */

const Q4 = (() => {
  const scale = 0.22;
  const x = (30 * 30 + 21 * 21 - 19.5 * 19.5) / (2 * 30);
  const y = Math.sqrt(21 * 21 - x * x);
  const A: XY = [0, 0];
  const B: XY = [30 * scale, 0];
  const C: XY = [x * scale, y * scale];
  const P = circumcenter({ A, B, C });
  return { A, B, C, P, radius: circumradius({ A, B, C }) };
})();

export const fig17sQ4: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s4-well',
    alt: 'المثلث $ABC$ بأطوال $30$ و $19.5$ و $21$، ومحورا $[AB]$ و $[AC]$ مرسومان متقطعَين ويتقاطعان في $P$، والدائرة المارة بالرؤوس الثلاثة ومركزها $P$.',
    caption:
      'حلّ السؤال 4: موقع البئر $P$ هو مركز الدائرة المارة بالخزانات الثلاث، أي تقاطع محوري ضلعين. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(4),
  },
  {
    segments: [
      segment(Q4.A, Q4.B),
      segment(Q4.B, Q4.C),
      segment(Q4.C, Q4.A),
      // The two perpendicular bisectors that fix P: of [AB] and of [AC].
      segment(...bisectorLine(Q4.A, Q4.B, 1.2, 3.6), { tone: 'aux', dashed: true }),
      segment(...bisectorLine(Q4.A, Q4.C, 1.5, 3.6), { tone: 'aux', dashed: true }),
    ],
    circles: [circleEl(Q4.P, Q4.radius, { tone: 'aux', dashed: true })],
    points: [
      point(Q4.A, 'A', 'sw'),
      point(Q4.B, 'B', 'se'),
      point(Q4.C, 'C', 'n'),
      point(Q4.P, 'P', 'n', 'image'),
    ],
    texts: [
      label([midPoint(Q4.A, Q4.B)[0], -0.55], '30'),
      label([midPoint(Q4.B, Q4.C)[0] + 0.5, midPoint(Q4.B, Q4.C)[1] + 0.35], '19.5'),
      label([midPoint(Q4.C, Q4.A)[0] - 0.55, midPoint(Q4.C, Q4.A)[1]], '21'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q5 — F is the orthocentre of triangle AEC                                  */
/* -------------------------------------------------------------------------- */

const Q5 = (() => {
  const scene = L17_SCENES.q5;
  const H = lineIntersection(scene.C, scene.F, scene.A, scene.E);
  return { ...scene, H };
})();

export const fig17sQ5: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s5-orthocentre',
    alt: 'المثلث $ABC$، والقطعة $[ED]$، والقطعة $[AE]$، والقطعة $[CF]$، وعلامة زاوية قائمة عند تقاطع $(AE)$ و $(CF)$، إضافة إلى الزاويتين القائمتين المطبوعتين عند $B$ و $D$.',
    caption:
      'حلّ السؤال 5: $F$ هو ملتقى ارتفاعَي المثلث $AEC$، فالمستقيم $(CF)$ هو الارتفاع الثالث، ومنه $(CF) \\perp (AE)$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(5),
  },
  {
    segments: [
      segment(Q5.A, Q5.B),
      segment(Q5.B, Q5.C),
      segment(Q5.C, Q5.A),
      segment(Q5.B, Q5.E),
      segment(Q5.E, Q5.D),
      segment(Q5.A, Q5.E, { tone: 'image' }),
      segment(Q5.C, Q5.F, { tone: 'image' }),
      segment(Q5.A, Q5.F),
    ],
    angles: [
      rightAngle(Q5.B, unitVec(Q5.B, Q5.A), unitVec(Q5.B, Q5.C)),
      rightAngle(Q5.D, unitVec(Q5.D, Q5.A), unitVec(Q5.D, Q5.E)),
      rightAngle(Q5.H, unitVec(Q5.H, Q5.C), unitVec(Q5.H, Q5.A)),
    ],
    points: [
      point(Q5.A, 'A', 'nw'),
      point(Q5.B, 'B', 'se'),
      point(Q5.C, 'C', 'e'),
      point(Q5.D, 'D', 'ne'),
      point(Q5.E, 'E', 'w'),
      point(Q5.F, 'F', 'nw'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q6 — the three angle bisectors of a 5-6-7 triangle                         */
/* -------------------------------------------------------------------------- */

const Q6 = (() => {
  const scale = 0.75;
  const A: XY = [0, 0];
  const B: XY = [5 * scale, 0];
  const x = (5 * 5 + 7 * 7 - 6 * 6) / (2 * 5);
  const y = Math.sqrt(7 * 7 - x * x);
  const C: XY = [x * scale, y * scale];
  const I = incentreOf({ A, B, C });
  return {
    A,
    B,
    C,
    I,
    onBC: lineIntersection(A, I, B, C),
    onCA: lineIntersection(B, I, C, A),
    onAB: lineIntersection(C, I, A, B),
  };
})();

export const fig17sQ6: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s6-bisectors',
    alt: 'المثلث $ABC$ بأطوال $AB = 5$ و $BC = 6$ و $CA = 7$، ومنصفات زواياه الثلاثة مرسومة وتتقاطع في النقطة $I$.',
    caption:
      'حلّ السؤال 6: منصفات الزوايا الثلاث تتلاقى في مركز الدائرة الماسة للأضلاع داخلاً. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(6),
  },
  {
    segments: [
      segment(Q6.A, Q6.B),
      segment(Q6.B, Q6.C),
      segment(Q6.C, Q6.A),
      segment(Q6.A, Q6.onBC, { tone: 'image' }),
      segment(Q6.B, Q6.onCA, { tone: 'image' }),
      segment(Q6.C, Q6.onAB, { tone: 'image' }),
    ],
    points: [
      point(Q6.A, 'A', 'sw'),
      point(Q6.B, 'B', 'se'),
      point(Q6.C, 'C', 'n'),
      point(Q6.I, 'I', 'n'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q7 — the centroid of an equilateral triangle is the circumcentre           */
/* -------------------------------------------------------------------------- */

const Q7 = (() => {
  const B: XY = [0, 0];
  const C: XY = [6, 0];
  const A: XY = [3, 3 * Math.sqrt(3)];
  const O: XY = [3, Math.sqrt(3)];
  return { A, B, C, O, radius: 2 * Math.sqrt(3) };
})();

export const fig17sQ7: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s7-equilateral',
    alt: 'مثلث متساوي الأضلاع $ABC$، والدائرة المارة برؤوسه ومركزها $O$، والمتوسطات الثلاثة مرسومة متقطعة وتتقاطع في $O$.',
    caption:
      'حلّ السؤال 7: في المثلث المتساوي الأضلاع تنطبق المتوسطات والمحاور والارتفاعات والمنصفات، فمركز الثقل هو مركز الدائرة نفسه. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(7),
  },
  {
    segments: [
      segment(Q7.A, Q7.B, { ticks: 1 }),
      segment(Q7.B, Q7.C, { ticks: 1 }),
      segment(Q7.C, Q7.A, { ticks: 1 }),
      segment(Q7.A, midPoint(Q7.B, Q7.C), { tone: 'aux', dashed: true }),
      segment(Q7.B, midPoint(Q7.C, Q7.A), { tone: 'aux', dashed: true }),
      segment(Q7.C, midPoint(Q7.A, Q7.B), { tone: 'aux', dashed: true }),
    ],
    circles: [circleEl(Q7.O, Q7.radius, { tone: 'image' })],
    points: [
      point(Q7.A, 'A', 'n'),
      point(Q7.B, 'B', 'sw'),
      point(Q7.C, 'C', 'se'),
      point(Q7.O, 'O', 's'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q9 — D and E are the reflections of A; G is the centroid of ADE            */
/* -------------------------------------------------------------------------- */

const Q9 = (() => {
  const A: XY = [2.6, 4.6];
  const B: XY = [0, 0];
  const C: XY = [5.6, 0];
  const D = reflectOverPoint(A, B);
  const E = reflectOverPoint(A, C);
  const G: XY = [(A[0] + D[0] + E[0]) / 3, (A[1] + D[1] + E[1]) / 3];
  return { A, B, C, D, E, G };
})();

export const fig17sQ9: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s9-centroid',
    alt: 'المثلث $ABC$، والنقطتان $D$ و $E$ نظيرتا $A$ بالنسبة إلى $B$ و $C$، والقطعتان $[DC]$ و $[EB]$ متقاطعتان في $G$، وعلامات تساوٍ على $[AB]$ و $[BD]$ وعلى $[AC]$ و $[CE]$.',
    caption:
      'حلّ السؤال 9: $B$ و $C$ منتصفا $[AD]$ و $[AE]$، فالقطعتان $[DC]$ و $[EB]$ متوسطان في المثلث $ADE$، ونقطة تقاطعهما $G$ هي مركز ثقله. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(9),
  },
  {
    segments: [
      segment(Q9.A, Q9.B, { ticks: 1 }),
      segment(Q9.B, Q9.D, { ticks: 1 }),
      segment(Q9.A, Q9.C, { ticks: 1 }),
      segment(Q9.C, Q9.E, { ticks: 1 }),
      segment(Q9.B, Q9.C),
      segment(Q9.D, Q9.C, { tone: 'image' }),
      segment(Q9.E, Q9.B, { tone: 'image' }),
    ],
    points: [
      point(Q9.A, 'A', 'n'),
      point(Q9.B, 'B', 'nw'),
      point(Q9.C, 'C', 'ne'),
      point(Q9.D, 'D', 'sw'),
      point(Q9.E, 'E', 'se'),
      point(Q9.G, 'G', 's'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q10 — the two triangles share the median [MO]                              */
/* -------------------------------------------------------------------------- */

const Q10 = (() => {
  const scene = L17_SCENES.q10;
  const G: XY = [
    scene.M[0] + (2 / 3) * (scene.O[0] - scene.M[0]),
    scene.M[1] + (2 / 3) * (scene.O[1] - scene.M[1]),
  ];
  return { ...scene, G };
})();

export const fig17sQ10: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s10-centroid',
    alt: 'متوازي الأضلاع $ABCD$ ومركزه $O$، والنقطة $M$ خارجه، والنقطة $G$ على $[MO]$ بحيث $MG = \\frac{2}{3} MO$.',
    caption:
      'حلّ السؤال 10: $O$ منتصف $[AC]$ ومنتصف $[BD]$، فالمتوسط $[MO]$ مشترك بين المثلثين $MAC$ و $MBD$؛ ومركز الثقل في كليهما هو النقطة نفسها على بعد ثلثَي المتوسط من $M$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(10),
  },
  {
    segments: [
      segment(Q10.A, Q10.B),
      segment(Q10.B, Q10.C),
      segment(Q10.C, Q10.D),
      segment(Q10.D, Q10.A),
      segment(Q10.A, Q10.C, { tone: 'aux', dashed: true }),
      segment(Q10.B, Q10.D, { tone: 'aux', dashed: true }),
      segment(Q10.M, Q10.A, { tone: 'image' }),
      segment(Q10.M, Q10.C, { tone: 'image' }),
      segment(Q10.M, Q10.O, { tone: 'image' }),
      segment(Q10.M, Q10.G, { ticks: 2 }),
      segment(Q10.G, Q10.O, { ticks: 1 }),
    ],
    points: [
      point(Q10.A, 'A', 'sw'),
      point(Q10.B, 'B', 'se'),
      point(Q10.C, 'C', 'ne'),
      point(Q10.D, 'D', 'nw'),
      point(Q10.O, 'O', 's'),
      point(Q10.M, 'M', 'nw'),
      point(Q10.G, 'G', 'e'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q11 — AE = EF = FC                                                         */
/* -------------------------------------------------------------------------- */

const Q11 = (() => {
  const A: XY = [0, 0];
  const B: XY = [6.4, 0];
  const C: XY = [7.8, 3.4];
  const D: XY = [1.4, 3.4];
  const O = midPoint(A, C);
  const E: XY = [(A[0] + B[0] + D[0]) / 3, (A[1] + B[1] + D[1]) / 3];
  const F: XY = [(C[0] + B[0] + D[0]) / 3, (C[1] + B[1] + D[1]) / 3];
  return { A, B, C, D, O, E, F };
})();

export const fig17sQ11: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s11-three-equal',
    alt: 'متوازي الأضلاع $ABCD$، والقطر $[AC]$، والنقطتان $E$ و $F$ مركزا ثقل المثلثين $ABD$ و $CBD$ على $[AC]$، والقطع $[AE]$ و $[EF]$ و $[FC]$ تحمل علامات تساوٍ.',
    caption:
      'حلّ السؤال 11: $OE = \\frac{1}{3}OA$ و $OF = \\frac{1}{3}OC$، ومن $OA = OC$ ينتج $OE = OF$ ثم $AE = EF = FC$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(11),
  },
  {
    segments: [
      segment(Q11.A, Q11.B),
      segment(Q11.B, Q11.C),
      segment(Q11.C, Q11.D),
      segment(Q11.D, Q11.A),
      segment(Q11.A, Q11.C, { tone: 'aux', dashed: true }),
      segment(Q11.B, Q11.D, { tone: 'aux', dashed: true }),
      segment(Q11.A, Q11.E, { ticks: 1 }),
      segment(Q11.E, Q11.F, { ticks: 1 }),
      segment(Q11.F, Q11.C, { ticks: 1 }),
    ],
    points: [
      point(Q11.A, 'A', 'sw'),
      point(Q11.B, 'B', 'se'),
      point(Q11.C, 'C', 'ne'),
      point(Q11.D, 'D', 'nw'),
      point(Q11.O, 'O', 's'),
      point(Q11.E, 'E', 'sw'),
      point(Q11.F, 'F', 'ne'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q12 — G is also the centroid of AJK                                        */
/* -------------------------------------------------------------------------- */

const Q12 = (() => {
  const A: XY = [3, 5.6];
  const B: XY = [-2, 0];
  const C: XY = [8, 0];
  const I = midPoint(B, C);
  const J = midPoint(B, I);
  const K = midPoint(I, C);
  const G: XY = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  return { A, B, C, I, J, K, G };
})();

export const fig17sQ12: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s12-centroid-ajk',
    alt: 'المثلث $ABC$، والنقاط $I$ و $J$ و $K$ على $[BC]$ بحيث $I$ منتصف $[BC]$ و $J$ منتصف $[BI]$ و $K$ منتصف $[IC]$، والمثلث $AJK$ مرسوم، ومركز ثقله $G$.',
    caption:
      'حلّ السؤال 12: $I$ منتصف $[JK]$، فالمتوسط $[AI]$ في المثلث $ABC$ هو نفسه متوسط المثلث $AJK$، و $G$ يقسمه بنسبة $2:1$ من $A$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(12),
  },
  {
    segments: [
      segment(Q12.A, Q12.B),
      segment(Q12.B, Q12.C),
      segment(Q12.C, Q12.A),
      segment(Q12.B, Q12.J, { ticks: 1 }),
      segment(Q12.J, Q12.I, { ticks: 1 }),
      segment(Q12.I, Q12.K, { ticks: 1 }),
      segment(Q12.K, Q12.C, { ticks: 1 }),
      segment(Q12.A, Q12.J, { tone: 'image' }),
      segment(Q12.A, Q12.K, { tone: 'image' }),
      segment(Q12.A, Q12.I, { tone: 'aux', dashed: true }),
    ],
    points: [
      point(Q12.A, 'A', 'n'),
      point(Q12.B, 'B', 'sw'),
      point(Q12.C, 'C', 'se'),
      point(Q12.I, 'I', 's'),
      point(Q12.J, 'J', 's'),
      point(Q12.K, 'K', 's'),
      point(Q12.G, 'G', 'e'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q13 — four remarkable lines from A                                         */
/* -------------------------------------------------------------------------- */

const Q13 = (() => {
  const A: XY = [0.5, 6];
  const B: XY = [-2.6, 0];
  const C: XY = [6.4, 0];
  const M = midPoint(B, C);
  const H = footOnLine(A, B, C);
  const I = incentreOf({ A, B, C });
  const P = lineIntersection(A, I, B, C);
  return { A, B, C, M, H, P };
})();

export const fig17sQ13: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s13-four-lines',
    alt: 'المثلث $ABC$، والمتوسط $[AM]$، ومنصف الزاوية $\\widehat{A}$ الواصل إلى $P$ على $[BC]$، ومحور $[BC]$ العمودي عليه في $M$، والارتفاع $[AH]$؛ والعلامات القائمة عند $H$ وعند $M$.',
    caption:
      'حلّ السؤال 13: المتوسط يصل $A$ بمنتصف $[BC]$ (النقطة $M$)، ومحور $[BC]$ هو العمودي عليه في $M$، والارتفاع $[AH]$، ومنصف الزاوية $\\widehat{A}$ يصل إلى $P$ على $[BC]$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(13),
  },
  {
    segments: [
      segment(Q13.A, Q13.B),
      segment(Q13.B, Q13.C),
      segment(Q13.C, Q13.A),
      segment(Q13.A, Q13.M, { tone: 'image' }),
      segment(Q13.A, Q13.P, { tone: 'image' }),
      segment(Q13.A, Q13.H, { tone: 'aux', dashed: true }),
      segment([Q13.M[0], -0.9], [Q13.M[0], 7.1], { tone: 'aux', dashed: true }),
    ],
    angles: [
      rightAngle(Q13.H, unitVec(Q13.H, Q13.A), unitVec(Q13.H, Q13.B)),
      rightAngle(Q13.M, unitVec(Q13.M, Q13.A), unitVec(Q13.M, Q13.C)),
    ],
    points: [
      point(Q13.A, 'A', 'n'),
      point(Q13.B, 'B', 'sw'),
      point(Q13.C, 'C', 'se'),
      point(Q13.M, 'M', 's'),
      point(Q13.H, 'H', 'sw'),
      point(Q13.P, 'P', 'se'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q15 — the three altitudes of an obtuse triangle                            */
/* -------------------------------------------------------------------------- */

const Q15 = (() => {
  const B: XY = [0, 0];
  const A: XY = [-2.4, 3.2];
  const C: XY = [5.6, 2.0];
  const Ha = footOnLine(A, B, C);
  const Hb = footOnLine(B, A, C);
  const Hc = footOnLine(C, A, B);
  const H = orthocentreOf({ A, B, C });
  return { A, B, C, Ha, Hb, Hc, H };
})();

export const fig17sQ15: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s15-altitudes',
    alt: 'المثلث $ABC$ المنفرج في $B$، وارتفاعاته الثلاثة مرسومة، وامتدادات الضلعين مرسومة متقطعة، وعلامات الزوايا القائمة عند الأقدام، ونقطة تلاقي الارتفاعات $H$ خارج المثلث.',
    caption:
      'حلّ السؤال 15: الارتفاعان المارّان بـ $A$ و $B$ يحتاجان إلى تمديد الضلعين، والارتفاع المار بـ $C$ هو المستقيم الذي يصل $C$ بملتقى الارتفاعين. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(15),
  },
  {
    segments: [
      segment(Q15.A, Q15.B),
      segment(Q15.B, Q15.C),
      segment(Q15.C, Q15.A),
      segment(Q15.B, Q15.Ha, { tone: 'aux', dashed: true }),
      segment(Q15.B, Q15.Hc, { tone: 'aux', dashed: true }),
      segment(Q15.A, Q15.Ha, { tone: 'image' }),
      segment(Q15.B, Q15.Hb, { tone: 'image' }),
      segment(Q15.C, Q15.Hc, { tone: 'image' }),
    ],
    angles: [
      rightAngle(Q15.Ha, unitVec(Q15.Ha, Q15.C), unitVec(Q15.Ha, Q15.A)),
      rightAngle(Q15.Hb, unitVec(Q15.Hb, Q15.C), unitVec(Q15.Hb, Q15.B)),
      rightAngle(Q15.Hc, unitVec(Q15.Hc, Q15.A), unitVec(Q15.Hc, Q15.C)),
    ],
    points: [
      point(Q15.A, 'A', 'nw'),
      point(Q15.B, 'B', 's'),
      point(Q15.C, 'C', 'e'),
      point(Q15.H, 'H', 'w', 'image'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q16 — the three angle bisectors of an obtuse triangle                      */
/* -------------------------------------------------------------------------- */

const Q16 = (() => {
  const B: XY = [0, 0];
  const A: XY = [-2.4, 3.2];
  const C: XY = [5.6, 2.0];
  const I = incentreOf({ A, B, C });
  const PA = lineIntersection(A, I, B, C);
  const PB = lineIntersection(B, I, C, A);
  const PC = lineIntersection(C, I, A, B);
  return { A, B, C, I, PA, PB, PC };
})();

export const fig17sQ16: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s16-bisectors',
    alt: 'المثلث $ABC$ المنفرج في $B$، ومنصفات زواياه الثلاثة مرسومة وتتقاطع في النقطة $I$ داخل المثلث.',
    caption:
      'حلّ السؤال 16: المنصفان المرسومان بالمنقلة والفرجار يتقاطعان في $I$، والمنصف الثالث هو المستقيم $(CI)$ ويمكن رسمه بالمسطرة وحدها. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(16),
  },
  {
    segments: [
      segment(Q16.A, Q16.B),
      segment(Q16.B, Q16.C),
      segment(Q16.C, Q16.A),
      segment(Q16.A, Q16.PA, { tone: 'image' }),
      segment(Q16.B, Q16.PB, { tone: 'image' }),
      segment(Q16.C, Q16.PC, { tone: 'image' }),
    ],
    points: [
      point(Q16.A, 'A', 'nw'),
      point(Q16.B, 'B', 's'),
      point(Q16.C, 'C', 'e'),
      point(Q16.I, 'I', 'n'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q18 — the six reflections of H                                             */
/* -------------------------------------------------------------------------- */

const Q18 = (() => {
  const A: XY = [0.6, 5.4];
  const B: XY = [-2.2, 0];
  const C: XY = [5.6, 0];
  const H = orthocentreOf({ A, B, C });
  const O = circumcenter({ A, B, C });
  const radius = circumradius({ A, B, C });
  const H1 = reflectOverLine(H, A, B);
  const H2 = reflectOverLine(H, B, C);
  const H3 = reflectOverLine(H, C, A);
  const I1 = midPoint(B, C);
  const I2 = midPoint(C, A);
  const I3 = midPoint(A, B);
  const J1 = reflectOverPoint(H, I1);
  const J2 = reflectOverPoint(H, I2);
  const J3 = reflectOverPoint(H, I3);
  return { A, B, C, H, O, radius, H1, H2, H3, J1, J2, J3 };
})();

const Q18_BASE = {
  segments: [segment(Q18.A, Q18.B), segment(Q18.B, Q18.C), segment(Q18.C, Q18.A)],
  circles: [circleEl(Q18.O, Q18.radius, { tone: 'image' })],
  points: [
    point(Q18.A, 'A', 'n'),
    point(Q18.B, 'B', 'sw'),
    point(Q18.C, 'C', 'se'),
    point(Q18.H, 'H', 'sw', 'image'),
    point(Q18.O, 'O', 's', 'image'),
  ],
};

export const fig17sQ18a: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s18a-reflections-sides',
    alt: 'المثلث $ABC$، ومركز تعامده $H$، والدائرة المارة برؤوسه ومركزها $O$، والنقاط $H_1$ و $H_2$ و $H_3$ نظيرات $H$ بالنسبة إلى أضلاع المثلث، وكلها على الدائرة.',
    caption:
      'حلّ السؤال 18 ③: نظيرة مركز التعامد بالنسبة إلى كل ضلع تقع على الدائرة المارة بالرؤوس. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(18),
  },
  {
    ...Q18_BASE,
    segments: [
      ...Q18_BASE.segments,
      segment(Q18.H, Q18.H1, { tone: 'aux', dashed: true }),
      segment(Q18.H, Q18.H2, { tone: 'aux', dashed: true }),
      segment(Q18.H, Q18.H3, { tone: 'aux', dashed: true }),
    ],
    points: [
      ...Q18_BASE.points,
      point(Q18.H1, 'H₁', 'nw', 'image'),
      point(Q18.H2, 'H₂', 's', 'image'),
      point(Q18.H3, 'H₃', 'ne', 'image'),
    ],
  },
);

export const fig17sQ18b: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s18b-reflections-midpoints',
    alt: 'المثلث $ABC$، ومركز تعامده $H$، والدائرة المارة برؤوسه ومركزها $O$، والنقاط $J_1$ و $J_2$ و $J_3$ نظيرات $H$ بالنسبة إلى منتصفات الأضلاع، وكلها على الدائرة.',
    caption:
      'حلّ السؤال 18 ④: نظيرة مركز التعامد بالنسبة إلى منتصف ضلع هي النقطة المقابلة لرأس هذا الضلع على الدائرة. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(18),
  },
  {
    ...Q18_BASE,
    segments: [
      ...Q18_BASE.segments,
      segment(Q18.H, Q18.J1, { tone: 'aux', dashed: true }),
      segment(Q18.H, Q18.J2, { tone: 'aux', dashed: true }),
      segment(Q18.H, Q18.J3, { tone: 'aux', dashed: true }),
    ],
    points: [
      ...Q18_BASE.points,
      point(Q18.J1, 'J₁', 's', 'image'),
      point(Q18.J2, 'J₂', 'ne', 'image'),
      point(Q18.J3, 'J₃', 'nw', 'image'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q19 — (OK) is the perpendicular bisector of [BD]                           */
/* -------------------------------------------------------------------------- */

const Q19 = (() => {
  const scene = L17_SCENES.q19;
  return { ...scene, O: midPoint(scene.A, scene.C) };
})();

export const fig17sQ19: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s19-perpendicular-bisector',
    alt: 'متوازي الأضلاع $ABCD$، والمحوران $(d_1)$ و $(d_2)$ المتقاطعان في $K$، والقطعة $[OK]$، وعلامة زاوية قائمة عند $O$ بين $(OK)$ و $(BD)$، وعلامتا تساوٍ على $[BO]$ و $[OD]$.',
    caption:
      'حلّ السؤال 19: $K$ مركز الدائرة المارة بالمثلث $ABD$، فهو على محور $[BD]$؛ و $O$ منتصف $[BD]$، فالمستقيم $(OK)$ هو محور $[BD]$ نفسه. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(19),
  },
  {
    segments: [
      segment(Q19.A, Q19.B),
      segment(Q19.B, Q19.C),
      segment(Q19.C, Q19.D),
      segment(Q19.D, Q19.A),
      segment(Q19.B, Q19.D, { tone: 'ink' }),
      segment(Q19.d1From, Q19.d1To, { tone: 'image' }),
      segment(Q19.d2From, Q19.d2To, { tone: 'image' }),
      segment(Q19.O, Q19.K, { tone: 'image' }),
      segment(Q19.B, Q19.O, { ticks: 1 }),
      segment(Q19.O, Q19.D, { ticks: 1 }),
    ],
    angles: [rightAngle(Q19.O, unitVec(Q19.O, Q19.K), unitVec(Q19.O, Q19.B))],
    points: [
      point(Q19.A, 'A', 'nw'),
      point(Q19.B, 'B', 'ne'),
      point(Q19.C, 'C', 'se'),
      point(Q19.D, 'D', 'sw'),
      point(Q19.O, 'O', 'n'),
      point(Q19.K, 'K', 's'),
    ],
    texts: [
      label([Q19.d1From[0] - 0.9, Q19.d1From[1] + 0.4], '(d1)'),
      label([Q19.d2From[0], Q19.d2From[1] + 0.6], '(d2)'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q20 — J is the incentre of triangle OAB                                    */
/* -------------------------------------------------------------------------- */

const Q20 = (() => {
  const O: XY = [0, 0];
  const A: XY = [-2.4, -1.8];
  const B: XY = [2.4, -1.8];
  const I = midPoint(A, B);
  const J = incentreOf({ A: O, B: A, C: B });
  return { O, A, B, I, J, radius: 3 };
})();

export const fig17sQ20: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s20-incentre',
    alt: 'دائرة مركزها $O$، والوتر $[AB]$، ومنتصفه $I$، والمستقيم $(OI)$، ومنصف الزاوية $\\widehat{OAB}$ يقطع $[OI]$ في $J$، والقطعة $[BJ]$، وعلامة زاوية قائمة عند $I$.',
    caption:
      'حلّ السؤال 20: $J$ هو ملتقى منصفي الزاويتين $\\widehat{OAB}$ و $\\widehat{AOB}$، فهو مركز الدائرة الماسة لأضلاع المثلث $OAB$، ومنه $(BJ)$ منصف الزاوية $\\widehat{ABO}$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(20),
  },
  {
    segments: [
      segment(Q20.O, Q20.A),
      segment(Q20.A, Q20.B),
      segment(Q20.B, Q20.O),
      segment(Q20.O, Q20.I, { tone: 'image' }),
      segment(Q20.A, Q20.J, { tone: 'image' }),
      segment(Q20.J, rayPoint(Q20.A, Q20.J, 4.2), { tone: 'aux', dashed: true }),
      segment(Q20.B, Q20.J, { tone: 'image' }),
    ],
    circles: [circleEl(Q20.O, Q20.radius, { tone: 'ink' })],
    angles: [rightAngle(Q20.I, unitVec(Q20.I, Q20.O), unitVec(Q20.I, Q20.A))],
    points: [
      point(Q20.O, 'O', 'n'),
      point(Q20.A, 'A', 'sw'),
      point(Q20.B, 'B', 'se'),
      point(Q20.I, 'I', 's'),
      point(Q20.J, 'J', 'ne'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q21 — D is the orthocentre of triangle BMN                                 */
/* -------------------------------------------------------------------------- */

const Q21 = (() => {
  const { A, B, C, D } = L17_SCENES.q21;
  const M = lineIntersection(B, A, C, D);
  const N = lineIntersection(A, D, B, C);
  const foot = lineIntersection(B, D, M, N);
  return { A, B, C, D, M, N, foot };
})();

export const fig17sQ21: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s21-orthocentre',
    alt: 'الشكل الرباعي $ABCD$، والمستقيمان $(BA)$ و $(CD)$ يتقاطعان في $M$، و $(AD)$ و $(BC)$ يتقاطعان في $N$، والمثلث $BMN$، وارتفاعاه $(MC)$ و $(NA)$ المتقاطعان في $D$، وعلامة زاوية قائمة عند تقاطع $(BD)$ مع $(MN)$.',
    caption:
      'حلّ السؤال 21: في المثلث $BMN$، $(MC)$ و $(NA)$ ارتفاعان يتقاطعان في $D$، فالنقطة $D$ مركز تعامد، ومنه $(BD)$ هو الارتفاع الثالث و $(BD) \\perp (MN)$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(21),
  },
  {
    segments: [
      segment(Q21.A, Q21.B),
      segment(Q21.B, Q21.C),
      segment(Q21.C, Q21.D),
      segment(Q21.D, Q21.A),
      segment(Q21.B, Q21.M, { tone: 'aux', dashed: true }),
      segment(Q21.B, Q21.N, { tone: 'aux', dashed: true }),
      segment(Q21.M, Q21.N, { tone: 'aux', dashed: true }),
      segment(Q21.M, Q21.C, { tone: 'image' }),
      segment(Q21.N, Q21.A, { tone: 'image' }),
      segment(Q21.B, Q21.D, { tone: 'image' }),
    ],
    angles: [
      rightAngle(Q21.A, unitVec(Q21.A, Q21.B), unitVec(Q21.A, Q21.D)),
      rightAngle(Q21.C, unitVec(Q21.C, Q21.B), unitVec(Q21.C, Q21.D)),
      rightAngle(Q21.foot, unitVec(Q21.foot, Q21.B), unitVec(Q21.foot, Q21.M)),
    ],
    points: [
      point(Q21.A, 'A', 'nw'),
      point(Q21.B, 'B', 'sw'),
      point(Q21.C, 'C', 'se'),
      point(Q21.D, 'D', 'ne'),
      point(Q21.M, 'M', 'w'),
      point(Q21.N, 'N', 'e'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q22 — the angle between two altitudes                                      */
/* -------------------------------------------------------------------------- */

const Q22 = (() => {
  const scale = 0.8;
  const B: XY = [0, 0];
  const C: XY = [7 * scale, 0];
  const angle = (55 * Math.PI) / 180;
  const A: XY = [8 * scale * Math.cos(angle), 8 * scale * Math.sin(angle)];
  const H = footOnLine(A, B, C);
  const K = footOnLine(C, A, B);
  const O = orthocentreOf({ A, B, C });
  return { A, B, C, H, K, O };
})();

export const fig17sQ22: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s22-altitudes-angle',
    alt: 'المثلث $ABC$ حيث $BC = 7$ و $BA = 8$ والزاوية $\\widehat{ABC} = 55^\\circ$، والارتفاعان $[AH]$ و $[CK]$ متقاطعان في $O$، والزاوية $\\widehat{AOC}$ معلَّمة بالقيمة $125^\\circ$.',
    caption:
      'حلّ السؤال 22: الزاوية بين الارتفاعين المارّين بـ $A$ و $C$ تكمل الزاوية $\\widehat{ABC}$، أي $180^\\circ - 55^\\circ = 125^\\circ$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(22),
  },
  {
    segments: [
      segment(Q22.A, Q22.B),
      segment(Q22.B, Q22.C),
      segment(Q22.C, Q22.A),
      segment(Q22.A, Q22.H, { tone: 'image' }),
      segment(Q22.C, Q22.K, { tone: 'image' }),
      segment(Q22.B, Q22.O, { tone: 'aux', dashed: true }),
    ],
    angles: [
      rightAngle(Q22.H, unitVec(Q22.H, Q22.A), unitVec(Q22.H, Q22.C)),
      rightAngle(Q22.K, unitVec(Q22.K, Q22.C), unitVec(Q22.K, Q22.A)),
      angleMark(Q22.O, Q22.A, Q22.C, { label: '125°', radius: 0.95 }),
    ],
    points: [
      point(Q22.A, 'A', 'nw'),
      point(Q22.B, 'B', 'sw'),
      point(Q22.C, 'C', 'se'),
      point(Q22.H, 'H', 's'),
      point(Q22.K, 'K', 'ne'),
      point(Q22.O, 'O', 'e', 'image'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q23 — reconstruct A from BCG                                               */
/* -------------------------------------------------------------------------- */

const Q23 = (() => {
  const B: XY = [0, 0];
  const C: XY = [5.6, 0];
  const G: XY = [2.2, 2.4];
  const I = midPoint(B, C);
  const A: XY = [G[0] + 2 * (G[0] - I[0]), G[1] + 2 * (G[1] - I[1])];
  return { A, B, C, G, I };
})();

export const fig17sQ23: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s23-construction',
    alt: 'المثلث $ABC$، ومنتصف $[BC]$ هو $I$، والنقط $A$ و $G$ و $I$ على استقامة واحدة مع $AG = 2\\,GI$، والنقطة $G$ هي مركز ثقل المثلث $ABC$.',
    caption:
      'حلّ السؤال 23: يُنشأ منتصف $[BC]$، ثم يُمدد $[IG]$ في الاتجاه المعاكس بمقدار ضعف $GI$ للحصول على $A$؛ وبذلك $AG:GI = 2:1$ و $G$ مركز الثقل. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(23),
  },
  {
    segments: [
      segment(Q23.A, Q23.B),
      segment(Q23.B, Q23.C),
      segment(Q23.C, Q23.A),
      segment(Q23.A, Q23.I, { tone: 'image' }),
      segment(Q23.B, Q23.I, { ticks: 1 }),
      segment(Q23.I, Q23.C, { ticks: 1 }),
    ],
    points: [
      point(Q23.A, 'A', 'n'),
      point(Q23.B, 'B', 'sw'),
      point(Q23.C, 'C', 'se'),
      point(Q23.G, 'G', 'ne'),
      point(Q23.I, 'I', 's'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q24 — the parallel through G cuts AC at one third                          */
/* -------------------------------------------------------------------------- */

const Q24 = (() => {
  const scale = 0.8;
  const A: XY = [0, 0];
  const B: XY = [7 * scale, 0];
  const angle = (70 * Math.PI) / 180;
  const C: XY = [9 * scale * Math.cos(angle), 9 * scale * Math.sin(angle)];
  const G: XY = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const M: XY = sectionPoint(A, C, 1 / 3);
  const N = midPoint(A, B);
  return { A, B, C, G, M, N };
})();

export const fig17sQ24: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s24-parallel-centroid',
    alt: 'المثلث $ABC$ حيث $AB = 7$ و $AC = 9$ والزاوية $\\widehat{BAC} = 70^\\circ$، ومركز الثقل $G$، والمستقيم المار بـ $G$ الموازي لـ $(AB)$ يقطع $(AC)$ في $M$، والمتوسط من $C$ مرسوم.',
    caption:
      'حلّ السؤال 24: المستقيم الموازي لـ $(AB)$ من $G$ يقطع $[AC]$ في $M$ بحيث $AM = \\frac{1}{3}AC$، ومنه $MC = 6$ cm و $MG = \\frac{1}{3}AB \\approx 2.33$ cm. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(24),
  },
  {
    segments: [
      segment(Q24.A, Q24.B),
      segment(Q24.B, Q24.C),
      segment(Q24.C, Q24.A),
      segment(Q24.C, Q24.N, { tone: 'aux', dashed: true }),
      segment(Q24.M, Q24.G, { tone: 'image' }),
    ],
    points: [
      point(Q24.A, 'A', 'sw'),
      point(Q24.B, 'B', 'se'),
      point(Q24.C, 'C', 'n'),
      point(Q24.G, 'G', 'n'),
      point(Q24.M, 'M', 'w'),
      point(Q24.N, 'N', 's'),
    ],
    texts: [
      label([Q24.G[0] - 0.45, Q24.G[1] + 0.42], '2.33'),
      label([midPoint(Q24.M, Q24.C)[0] + 0.5, midPoint(Q24.M, Q24.C)[1]], '6'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q25 — F is the centroid of ABC                                             */
/* -------------------------------------------------------------------------- */

const Q25 = (() => {
  const A: XY = [0, 0];
  const B: XY = [6.4, 0];
  const C: XY = [8.0, 3.4];
  const D: XY = [1.6, 3.4];
  const O = midPoint(A, C);
  const E: XY = [(A[0] + B[0] + D[0]) / 3, (A[1] + B[1] + D[1]) / 3];
  const F: XY = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  return { A, B, C, D, O, E, F };
})();

export const fig17sQ25: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s25-parallelogram-centroid',
    alt: 'متوازي الأضلاع $ABCD$ ومركزه $O$، ومركز ثقل المثلث $ABD$ هو $E$، والمستقيم المار بـ $E$ الموازي لـ $(AB)$ يقطع $[BD]$ في $F$، و $F$ مركز ثقل المثلث $ABC$.',
    caption:
      'حلّ السؤال 25: في المثلث $ABD$، $E$ يقع على المتوسط $[AO]$، والمستقيم الموازي لـ $(AB)$ من $E$ يقطع $[BD]$ في $F$؛ وبحساب النسبة ينتج أن $F$ هو مركز ثقل $ABC$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(25),
  },
  {
    segments: [
      segment(Q25.A, Q25.B),
      segment(Q25.B, Q25.C),
      segment(Q25.C, Q25.D),
      segment(Q25.D, Q25.A),
      segment(Q25.A, Q25.C, { tone: 'aux', dashed: true }),
      segment(Q25.B, Q25.D, { tone: 'aux', dashed: true }),
      segment(Q25.E, Q25.F, { tone: 'image' }),
    ],
    points: [
      point(Q25.A, 'A', 'sw'),
      point(Q25.B, 'B', 'se'),
      point(Q25.C, 'C', 'ne'),
      point(Q25.D, 'D', 'nw'),
      point(Q25.O, 'O', 'n'),
      point(Q25.E, 'E', 'nw'),
      point(Q25.F, 'F', 'se'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q26 — the medial triangle and its centroid                                 */
/* -------------------------------------------------------------------------- */

const Q26 = (() => {
  const A: XY = [2.8, 5.4];
  const B: XY = [-1.6, 0];
  const C: XY = [6.8, 0];
  const I = midPoint(B, C);
  const J = midPoint(A, B);
  const K = midPoint(A, C);
  const G: XY = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const O = midPoint(J, K);
  return { A, B, C, I, J, K, G, O };
})();

export const fig17sQ26: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s26-mediators',
    alt: 'المثلث $ABC$، ومنتصفات أضلاعه $I$ و $J$ و $K$، والرباعي $AJIK$، والقطران $[AI]$ و $[JK]$ يتقاطعان في منتصفهما $O$، ومركز الثقل $G$ على $[AI]$.',
    caption:
      'حلّ السؤال 26: $AJIK$ متوازي أضلاع، فقطراه $[AI]$ و $[JK]$ يتناصفان في $O$؛ وبما أن $[IO]$ متوسط في المثلث $IJK$ و $IG = 2\\,GO$، فإن $G$ مركز ثقل $IJK$ أيضاً. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(26),
  },
  {
    segments: [
      segment(Q26.A, Q26.B),
      segment(Q26.B, Q26.C),
      segment(Q26.C, Q26.A),
      segment(Q26.A, Q26.J, { tone: 'image' }),
      segment(Q26.J, Q26.I, { tone: 'image' }),
      segment(Q26.I, Q26.K, { tone: 'image' }),
      segment(Q26.K, Q26.A, { tone: 'image' }),
      segment(Q26.A, Q26.I, { tone: 'aux', dashed: true }),
      segment(Q26.J, Q26.K, { tone: 'aux', dashed: true }),
      segment(Q26.J, Q26.O, { ticks: 1 }),
      segment(Q26.O, Q26.K, { ticks: 1 }),
    ],
    points: [
      point(Q26.A, 'A', 'n'),
      point(Q26.B, 'B', 'sw'),
      point(Q26.C, 'C', 'se'),
      point(Q26.I, 'I', 's'),
      point(Q26.J, 'J', 'nw'),
      point(Q26.K, 'K', 'ne'),
      point(Q26.G, 'G', 's'),
      point(Q26.O, 'O', 'n'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q27 — GK = AH / 3                                                          */
/* -------------------------------------------------------------------------- */

const Q27 = (() => {
  const A: XY = [0.8, 5.2];
  const B: XY = [-2.2, 0];
  const C: XY = [6.4, 0];
  const H = footOnLine(A, B, C);
  const G: XY = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const K = footOnLine(G, B, C);
  return { A, B, C, H, G, K };
})();

export const fig17sQ27: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s27-heights-area',
    alt: 'المثلث $ABC$، والارتفاع $[AH]$، ومركز الثقل $G$، والارتفاع $[GK]$ للمثلث $BCG$، وعلامتا زاوية قائمة عند $H$ وعند $K$.',
    caption:
      'حلّ السؤال 27: $AH \\parallel GK$ لأن كليهما عمودي على $(BC)$، و $GK = \\frac{1}{3}AH$ من تشابه المثلثين $MKG$ و $MHA$، ومنه مساحة $BCG$ ثلث مساحة $ABC$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(27),
  },
  {
    segments: [
      segment(Q27.A, Q27.B),
      segment(Q27.B, Q27.C),
      segment(Q27.C, Q27.A),
      segment(Q27.A, Q27.H, { tone: 'image' }),
      segment(Q27.G, Q27.K, { tone: 'image' }),
      segment(Q27.B, Q27.G),
      segment(Q27.G, Q27.C),
    ],
    angles: [
      rightAngle(Q27.H, unitVec(Q27.H, Q27.A), unitVec(Q27.H, Q27.C)),
      rightAngle(Q27.K, unitVec(Q27.K, Q27.G), unitVec(Q27.K, Q27.C)),
    ],
    points: [
      point(Q27.A, 'A', 'n'),
      point(Q27.B, 'B', 'sw'),
      point(Q27.C, 'C', 'se'),
      point(Q27.H, 'H', 's'),
      point(Q27.G, 'G', 'ne'),
      point(Q27.K, 'K', 's'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q28 — G is the centroid of AJK                                             */
/* -------------------------------------------------------------------------- */

const Q28 = (() => {
  const A: XY = [2.6, 5.2];
  const B: XY = [-1.4, 0];
  const C: XY = [7.6, 0];
  const I = midPoint(B, C);
  const G: XY = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const J = sectionPoint(B, C, 1 / 3);
  const K = sectionPoint(B, C, 2 / 3);
  return { A, B, C, I, G, J, K };
})();

export const fig17sQ28: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s28-shared-centroid',
    alt: 'المثلث $ABC$، ومركز ثقله $G$، والمستقيم المار بـ $G$ الموازي لـ $(AB)$ يقطع $[BC]$ في $J$، والموازي لـ $(AC)$ يقطع $[BC]$ في $K$، والمتوسط $[AI]$ مرسوم، والعلامات على $[JI]$ و $[IK]$.',
    caption:
      'حلّ السؤال 28: $J$ و $K$ يقسمان $[BC]$ إلى ثلاثة أثلاث، فـ $I$ منتصف $[JK]$؛ إذن $[AI]$ متوسط في المثلث $AJK$، و $G$ يقسمه بنسبة $2:1$، فهو مركز ثقله. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(28),
  },
  {
    segments: [
      segment(Q28.A, Q28.B),
      segment(Q28.B, Q28.C),
      segment(Q28.C, Q28.A),
      segment(Q28.A, Q28.I, { tone: 'aux', dashed: true }),
      segment(Q28.G, Q28.J, { tone: 'image' }),
      segment(Q28.G, Q28.K, { tone: 'image' }),
      segment(Q28.A, Q28.J, { tone: 'image' }),
      segment(Q28.A, Q28.K, { tone: 'image' }),
      segment(Q28.J, Q28.I, { ticks: 1 }),
      segment(Q28.I, Q28.K, { ticks: 1 }),
    ],
    points: [
      point(Q28.A, 'A', 'n'),
      point(Q28.B, 'B', 'sw'),
      point(Q28.C, 'C', 'se'),
      point(Q28.I, 'I', 's'),
      point(Q28.J, 'J', 's'),
      point(Q28.K, 'K', 's'),
      point(Q28.G, 'G', 'e'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Q29 — the angle at the incentre of a right triangle                        */
/* -------------------------------------------------------------------------- */

const Q29 = (() => {
  const A: XY = [0, 0];
  const B: XY = [5.4, 0];
  const C: XY = [0, 4.0];
  const O = incentreOf({ A, B, C });
  return { A, B, C, O, radius: O[1] };
})();

export const fig17sQ29: ContentBlock = figureBlockOf(
  {
    id: 'fig-u3e-s29-incircle',
    alt: 'المثلث $ABC$ القائم في $A$، والدائرة الماسة لأضلاعه داخلاً ومركزها $O$، والقطعتان $[OB]$ و $[OC]$، والزاوية $\\widehat{BOC}$ معلَّمة بالقيمة $135^\\circ$.',
    caption:
      'حلّ السؤال 29: $O$ مركز الدائرة الماسة، فـ $(OB)$ و $(OC)$ منصفا الزاويتين $\\widehat{B}$ و $\\widehat{C}$، ومنه $\\widehat{BOC} = 180^\\circ - \\frac{90^\\circ}{2} = 135^\\circ$. ' +
      CAPTION_SCHEMATIC,
    source: exerciseSource(29),
  },
  {
    segments: [
      segment(Q29.A, Q29.B),
      segment(Q29.B, Q29.C),
      segment(Q29.C, Q29.A),
      segment(Q29.O, Q29.B, { tone: 'image' }),
      segment(Q29.O, Q29.C, { tone: 'image' }),
    ],
    circles: [circleEl(Q29.O, Q29.radius, { tone: 'image' })],
    angles: [
      rightAngle(Q29.A, unitVec(Q29.A, Q29.B), unitVec(Q29.A, Q29.C)),
      angleMark(Q29.O, Q29.B, Q29.C, { label: '135°', radius: 0.85 }),
    ],
    points: [
      point(Q29.A, 'A', 'sw'),
      point(Q29.B, 'B', 'se'),
      point(Q29.C, 'C', 'n'),
      point(Q29.O, 'O', 'ne', 'image'),
    ],
  },
);

/* -------------------------------------------------------------------------- */
/*  Registry used by the solutions and the tests                               */
/* -------------------------------------------------------------------------- */

export const L17_SOLUTION_FIGURES: readonly {
  question: number;
  id: string;
  block: ContentBlock;
}[] = [
  { question: 3, id: 'fig-u3e-s3-circumcircle', block: fig17sQ3 },
  { question: 4, id: 'fig-u3e-s4-well', block: fig17sQ4 },
  { question: 5, id: 'fig-u3e-s5-orthocentre', block: fig17sQ5 },
  { question: 6, id: 'fig-u3e-s6-bisectors', block: fig17sQ6 },
  { question: 7, id: 'fig-u3e-s7-equilateral', block: fig17sQ7 },
  { question: 9, id: 'fig-u3e-s9-centroid', block: fig17sQ9 },
  { question: 10, id: 'fig-u3e-s10-centroid', block: fig17sQ10 },
  { question: 11, id: 'fig-u3e-s11-three-equal', block: fig17sQ11 },
  { question: 12, id: 'fig-u3e-s12-centroid-ajk', block: fig17sQ12 },
  { question: 13, id: 'fig-u3e-s13-four-lines', block: fig17sQ13 },
  { question: 15, id: 'fig-u3e-s15-altitudes', block: fig17sQ15 },
  { question: 16, id: 'fig-u3e-s16-bisectors', block: fig17sQ16 },
  { question: 18, id: 'fig-u3e-s18a-reflections-sides', block: fig17sQ18a },
  { question: 18, id: 'fig-u3e-s18b-reflections-midpoints', block: fig17sQ18b },
  { question: 19, id: 'fig-u3e-s19-perpendicular-bisector', block: fig17sQ19 },
  { question: 20, id: 'fig-u3e-s20-incentre', block: fig17sQ20 },
  { question: 21, id: 'fig-u3e-s21-orthocentre', block: fig17sQ21 },
  { question: 22, id: 'fig-u3e-s22-altitudes-angle', block: fig17sQ22 },
  { question: 23, id: 'fig-u3e-s23-construction', block: fig17sQ23 },
  { question: 24, id: 'fig-u3e-s24-parallel-centroid', block: fig17sQ24 },
  { question: 25, id: 'fig-u3e-s25-parallelogram-centroid', block: fig17sQ25 },
  { question: 26, id: 'fig-u3e-s26-mediators', block: fig17sQ26 },
  { question: 27, id: 'fig-u3e-s27-heights-area', block: fig17sQ27 },
  { question: 28, id: 'fig-u3e-s28-shared-centroid', block: fig17sQ28 },
  { question: 29, id: 'fig-u3e-s29-incircle', block: fig17sQ29 },
];

/**
 * The computed scenes behind the solution figures, exposed for the figure test.
 * Nothing here is rendered directly: the figures above already embed them.
 */
export const L17_SOLUTION_SCENES = {
  q3: Q3,
  q4: Q4,
  q5: Q5,
  q6: Q6,
  q7: Q7,
  q9: Q9,
  q10: Q10,
  q11: Q11,
  q12: Q12,
  q13: Q13,
  q15: Q15,
  q16: Q16,
  q18: Q18,
  q19: Q19,
  q20: Q20,
  q21: Q21,
  q22: Q22,
  q23: Q23,
  q24: Q24,
  q25: Q25,
  q26: Q26,
  q27: Q27,
  q28: Q28,
  q29: Q29,
} as const;
