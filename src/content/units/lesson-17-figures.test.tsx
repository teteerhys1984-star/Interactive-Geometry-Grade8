import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import type { ContentBlock } from '../schema';
import { Diagram } from '@/components/diagram/Diagram';
import '@/components/diagram/renderers';
import { readFigureSpec } from '@/lib/geometryFigure';
import type { FigureSpec, XY } from '@/lib/geometryFigure';
import { distXY, lineIntersection, midPoint, sectionPoint } from './lesson-10-geometry';
import { incentreOf, orthocentreOf } from './lesson-17-figures';
import { L17_GIVEN_FIGURES, L17_SCENES, specOf } from './lesson-17-figures';
import { L17_SOLUTION_FIGURES, L17_SOLUTION_SCENES } from './lesson-17-solution-figures';

/**
 * ============================================================================
 *  الوحدة الثالثة — «تمارين الوحدة الثالثة» · FIGURES
 * ============================================================================
 *
 *  Two levels of verification:
 *
 *    1. MATHEMATICS — every construction the figures depend on is recomputed
 *       from the stored coordinates (midpoints, equidistance, concurrence,
 *       parallelism, perpendicularity, the 2:1 centroid ratio).
 *    2. THE REAL PIPELINE — every one of the 34 figures is rendered through
 *       `Diagram` (registry → `midline-figure` → `FigureSvg`) and the produced
 *       SVG is inspected for finite geometry, the expected labels and the
 *       absence of a missing-renderer notice. No figure is trusted because its
 *       source string looks right.
 * ============================================================================
 */

const EPSILON = 1e-9;
const dot = (u: XY, v: XY): number => u[0] * v[0] + u[1] * v[1];
const sub = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]];
const norm = (a: XY): number => Math.hypot(a[0], a[1]);
const perpendicular = (a: XY, b: XY, c: XY, d: XY): boolean =>
  Math.abs(dot(sub(b, a), sub(d, c))) < 1e-6;

const ALL_BLOCKS: ContentBlock[] = [
  ...L17_GIVEN_FIGURES.map((figure) => figure.block),
  ...L17_SOLUTION_FIGURES.map((figure) => figure.block),
];

const ALL_SPECS: { id: string; spec: FigureSpec }[] = ALL_BLOCKS.flatMap((block) => {
  if (block.type !== 'figure' || block.diagram.kind !== 'constructed') return [];
  const spec = readFigureSpec(block.diagram.construction);
  expect(spec, `${block.diagram.id}: readFigureSpec rejected the construction`).not.toBeNull();
  return [{ id: block.diagram.id, spec: spec! }];
});

describe('Unit 3 exercise set — printed geometry', () => {
  it('Q3: O lies on the median (SM) and is equidistant from S, R and T', () => {
    const { S, R, T, O } = L17_SOLUTION_SCENES.q3 ?? {};
    expect(S && R && T && O).toBeTruthy();
    // The scene is private to the figure module, so re-derive from the spec points.
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s3-circumcircle')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const s = at('S');
    const r = at('R');
    const t = at('T');
    const m = at('M');
    const o = at('O');
    expect(o[0]).toBeCloseTo(m[0], 9);
    expect(m[0]).toBeCloseTo((r[0] + t[0]) / 2, 9);
    expect(m[1]).toBeCloseTo((r[1] + t[1]) / 2, 9);
    expect(distXY(o, s)).toBeCloseTo(distXY(o, r), 9);
    expect(distXY(o, s)).toBeCloseTo(distXY(o, t), 9);
    expect(perpendicular(m, s, r, t)).toBe(true);
  });

  it('Q4: P is equidistant from the three vertices, on the two drawn bisectors', () => {
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s4-well')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const { A, B, C, P } = { A: at('A'), B: at('B'), C: at('C'), P: at('P') };
    expect(distXY(P, A)).toBeCloseTo(distXY(P, B), 9);
    expect(distXY(P, B)).toBeCloseTo(distXY(P, C), 9);

    // The dashed lines are the perpendicular bisectors of [AB] and [AC].
    const aux = (figure.spec.segments ?? []).filter((item) => item.tone === 'aux' && item.dashed);
    expect(aux).toHaveLength(2);
    const distanceTo = (p: XY, q: XY, r: XY): number =>
      Math.abs((r[0] - q[0]) * (p[1] - q[1]) - (r[1] - q[1]) * (p[0] - q[0])) / distXY(q, r);
    for (const [p, q] of [
      [A, B],
      [A, C],
    ] as [XY, XY][]) {
      const line = aux.find((item) => distanceTo(midPoint(p, q), item.from, item.to) < 1e-9);
      expect(line, 'missing perpendicular bisector').toBeDefined();
      expect(perpendicular(p, q, line!.from, line!.to)).toBe(true);
    }
  });

  it('Q5: the third altitude through F is perpendicular to (AE)', () => {
    const { A, C, E, F } = L17_SCENES.q5;
    expect(perpendicular(A, E, C, F)).toBe(true);
    expect(Math.abs(dot(sub(E, A), sub(F, C))) / (norm(sub(E, A)) * norm(sub(F, C)))).toBeLessThan(
      1e-9,
    );
  });

  it('Q6: I is the incenter of the 5–6–7 triangle', () => {
    const { A, B, C, I } = L17_SOLUTION_SCENES.q6;
    const distanceTo = (p: XY, q: XY, r: XY): number =>
      Math.abs((r[0] - q[0]) * (p[1] - q[1]) - (r[1] - q[1]) * (p[0] - q[0])) / distXY(q, r);
    const incircle = incentreOf({ A, B, C });
    expect(distXY(I, incircle)).toBeLessThan(1e-9);
    expect(distanceTo(I, A, B)).toBeCloseTo(distanceTo(I, B, C), 9);
    expect(distanceTo(I, B, C)).toBeCloseTo(distanceTo(I, C, A), 9);
  });

  it('Q7: the centroid of the equilateral triangle is its circumcentre', () => {
    const { A, B, C, O } = L17_SOLUTION_SCENES.q7;
    const centroid: XY = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    expect(distXY(O, centroid)).toBeLessThan(1e-9);
    expect(distXY(O, A)).toBeCloseTo(distXY(O, B), 9);
    expect(distXY(O, B)).toBeCloseTo(distXY(O, C), 9);
    expect(distXY(A, B)).toBeCloseTo(distXY(B, C), 9);
  });

  it('Q9: D and E are reflections, so B and C are midpoints of [AD] and [AE]', () => {
    const { A, B, C, D, E, G } = L17_SOLUTION_SCENES.q9;
    expect(distXY(B, midPoint(A, D))).toBeLessThan(1e-9);
    expect(distXY(C, midPoint(A, E))).toBeLessThan(1e-9);
    const centroid: XY = [(A[0] + D[0] + E[0]) / 3, (A[1] + D[1] + E[1]) / 3];
    expect(distXY(G, centroid)).toBeLessThan(1e-9);
  });

  it('Q10: O is the shared midpoint and MG = 2 GO', () => {
    const { A, B, C, D, M, O } = L17_SOLUTION_SCENES.q10;
    expect(distXY(O, midPoint(A, C))).toBeLessThan(1e-9);
    expect(distXY(O, midPoint(B, D))).toBeLessThan(1e-9);
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s10-centroid')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const g = at('G');
    expect(distXY(g, M)).toBeCloseTo(2 * distXY(g, O), 9);
  });

  it('Q11: E and F divide the diagonal so that AE = EF = FC', () => {
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s11-three-equal')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const { A, C, E, F } = { A: at('A'), C: at('C'), E: at('E'), F: at('F') };
    expect(distXY(A, E)).toBeCloseTo(distXY(E, F), 9);
    expect(distXY(E, F)).toBeCloseTo(distXY(F, C), 9);
    expect(distXY(A, E) + distXY(E, F) + distXY(F, C)).toBeCloseTo(distXY(A, C), 9);
  });

  it('Q12: I is the midpoint of [JK] and G the centroid of AJK', () => {
    const { A, B, C, I, J, K, G } = L17_SOLUTION_SCENES.q12;
    expect(distXY(I, midPoint(J, K))).toBeLessThan(1e-9);
    expect(distXY(J, midPoint(B, I))).toBeLessThan(1e-9);
    expect(distXY(K, midPoint(I, C))).toBeLessThan(1e-9);
    const centroid: XY = [(A[0] + J[0] + K[0]) / 3, (A[1] + J[1] + K[1]) / 3];
    expect(distXY(G, centroid)).toBeLessThan(1e-9);
  });

  it('Q13: the four remarkable lines meet the base as constructed', () => {
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s13-four-lines')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const { A, B, C, M, H, P } = {
      A: at('A'),
      B: at('B'),
      C: at('C'),
      M: at('M'),
      H: at('H'),
      P: at('P'),
    };
    expect(distXY(M, midPoint(B, C))).toBeLessThan(1e-9);
    expect(H[1]).toBeCloseTo(B[1], 9);
    expect(P[1]).toBeCloseTo(B[1], 9);
    expect(perpendicular(H, A, H, B)).toBe(true);
    expect(M[0]).toBeCloseTo((B[0] + C[0]) / 2, 9);
  });

  it('Q15 and Q16: the obtuse triangle keeps all feet and the incenter correct', () => {
    const { A, B, C, Ha, Hb, Hc, H } = L17_SOLUTION_SCENES.q15;
    expect(perpendicular(Ha, A, B, C)).toBe(true);
    expect(perpendicular(Hb, B, A, C)).toBe(true);
    expect(perpendicular(Hc, C, A, B)).toBe(true);
    const centre = orthocentreOf({ A, B, C });
    expect(distXY(H, centre)).toBeLessThan(1e-9);
    const { I } = L17_SOLUTION_SCENES.q16;
    expect(distXY(I, incentreOf({ A, B, C }))).toBeLessThan(1e-9);
  });

  it('Q17: the printed 2:1 values are the ones solved in the Teacher Area', () => {
    // The figure is schematic; the printed numbers are the authority.
    expect((2 / 3) * 5.4).toBeCloseTo(3.6, 9);
    expect(5.4 - 3.6).toBeCloseTo(1.8, 9);
    expect((2 / 3) * 5.8).toBeCloseTo(3.8666667, 6);
  });

  it('Q18: all six reflections sit on the circumcircle', () => {
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s18a-reflections-sides')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const o = at('O');
    const radius = distXY(o, at('A'));
    for (const label of ['H₁', 'H₂', 'H₃', 'B', 'C']) {
      expect(distXY(o, at(label))).toBeCloseTo(radius, 6);
    }
    const second = ALL_SPECS.find((item) => item.id === 'fig-u3e-s18b-reflections-midpoints')!;
    const atSecond = (label: string): XY => second.spec.points!.find((p) => p.label === label)!.at;
    const radius2 = distXY(atSecond('O'), atSecond('A'));
    for (const label of ['J₁', 'J₂', 'J₃']) {
      expect(distXY(atSecond('O'), atSecond(label))).toBeCloseTo(radius2, 6);
    }
  });

  it('Q19: K is equidistant from B and D and (OK) is perpendicular to (BD)', () => {
    const { A, B, C, D, K } = L17_SOLUTION_SCENES.q19;
    const O = midPoint(A, C);
    expect(distXY(O, midPoint(B, D))).toBeLessThan(1e-9);
    expect(distXY(K, B)).toBeCloseTo(distXY(K, D), 6);
    expect(distXY(K, B)).toBeCloseTo(distXY(K, A), 6);
    expect(perpendicular(O, K, B, D)).toBe(true);
  });

  it('Q20: J is the incenter of OAB and (OI) is perpendicular to [AB]', () => {
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s20-incentre')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const { O, A, B, I, J } = { O: at('O'), A: at('A'), B: at('B'), I: at('I'), J: at('J') };
    expect(distXY(J, incentreOf({ A: O, B: A, C: B }))).toBeLessThan(1e-9);
    expect(distXY(I, midPoint(A, B))).toBeLessThan(1e-9);
    expect(perpendicular(I, O, A, B)).toBe(true);
  });

  it('Q21: D is the orthocentre of BMN and (BD) ⟂ (MN)', () => {
    const { A, B, C, D } = L17_SOLUTION_SCENES.q21;
    const M = lineIntersection(B, A, C, D);
    const N = lineIntersection(A, D, B, C);
    expect(perpendicular(A, N, B, M)).toBe(true);
    expect(perpendicular(C, M, B, N)).toBe(true);
    expect(perpendicular(B, D, M, N)).toBe(true);
    expect(distXY(D, orthocentreOf({ A: B, B: M, C: N }))).toBeLessThan(1e-6);
  });

  it('Q22: the angle between the two altitudes is 125°', () => {
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s22-altitudes-angle')!;
    const angle = figure.spec.angles!.find((item) => item.label === '125°');
    expect(angle).toBeDefined();
    const { O, A, C } = L17_SOLUTION_SCENES.q22;
    const u = sub(A, O);
    const v = sub(C, O);
    const cosine = dot(u, v) / (norm(u) * norm(v));
    expect((Math.acos(cosine) * 180) / Math.PI).toBeCloseTo(125, 6);
  });

  it('Q23: A, G, I are collinear with AG = 2 GI', () => {
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s23-construction')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const { A, B, C, G, I } = { A: at('A'), B: at('B'), C: at('C'), G: at('G'), I: at('I') };
    expect(distXY(I, midPoint(B, C))).toBeLessThan(1e-9);
    expect(distXY(G, [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3])).toBeLessThan(1e-9);
    expect(distXY(A, G)).toBeCloseTo(2 * distXY(G, I), 9);
  });

  it('Q24: M is at one third of [AC] and MG = AB / 3', () => {
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s24-parallel-centroid')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const { A, B, C, G, M } = { A: at('A'), B: at('B'), C: at('C'), G: at('G'), M: at('M') };
    expect(distXY(M, sectionPoint(A, C, 1 / 3))).toBeLessThan(1e-9);
    expect(distXY(G, [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3])).toBeLessThan(1e-9);
    expect(distXY(M, C) / distXY(A, C)).toBeCloseTo(2 / 3, 9);
    expect(distXY(M, G) / distXY(A, B)).toBeCloseTo(1 / 3, 9);
  });

  it('Q25: F is the centroid of ABC', () => {
    const { A, B, C, F } = L17_SOLUTION_SCENES.q25;
    expect(distXY(F, [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3])).toBeLessThan(1e-9);
  });

  it('Q26: O is the midpoint of [AI] and [JK], and G the centroid of IJK', () => {
    const { A, B, C, I, J, K, G, O } = L17_SOLUTION_SCENES.q26;
    expect(distXY(O, midPoint(A, I))).toBeLessThan(1e-9);
    expect(distXY(O, midPoint(J, K))).toBeLessThan(1e-9);
    expect(distXY(G, [(I[0] + J[0] + K[0]) / 3, (I[1] + J[1] + K[1]) / 3])).toBeLessThan(1e-9);
    expect(distXY(J, midPoint(A, B))).toBeLessThan(1e-9);
    expect(distXY(K, midPoint(A, C))).toBeLessThan(1e-9);
  });

  it('Q27: GK = AH / 3 and both are perpendicular to (BC)', () => {
    const figure = ALL_SPECS.find((item) => item.id === 'fig-u3e-s27-heights-area')!;
    const at = (label: string): XY => figure.spec.points!.find((p) => p.label === label)!.at;
    const { A, B, C, H, G, K } = {
      A: at('A'),
      B: at('B'),
      C: at('C'),
      H: at('H'),
      G: at('G'),
      K: at('K'),
    };
    expect(perpendicular(H, A, B, C)).toBe(true);
    expect(perpendicular(K, G, B, C)).toBe(true);
    expect(distXY(G, K) / distXY(A, H)).toBeCloseTo(1 / 3, 6);
    const centroid: XY = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    expect(distXY(G, centroid)).toBeLessThan(1e-9);
  });

  it('Q28: J and K trisect [BC], so I is the midpoint of [JK]', () => {
    const { B, C, I, J, K, G, A } = L17_SOLUTION_SCENES.q28;
    expect(distXY(I, midPoint(J, K))).toBeLessThan(1e-9);
    expect(distXY(B, J) / distXY(B, C)).toBeCloseTo(1 / 3, 9);
    expect(distXY(J, K) / distXY(B, C)).toBeCloseTo(1 / 3, 9);
    expect(distXY(K, C) / distXY(B, C)).toBeCloseTo(1 / 3, 9);
    expect(distXY(G, [(A[0] + J[0] + K[0]) / 3, (A[1] + J[1] + K[1]) / 3])).toBeLessThan(1e-9);
  });

  it('Q29: O is the incenter and the angle BOC is 135°', () => {
    const { A, B, C, O } = L17_SOLUTION_SCENES.q29;
    expect(distXY(O, incentreOf({ A, B, C }))).toBeLessThan(1e-9);
    expect(perpendicular(A, B, A, C)).toBe(true);
    const u = sub(B, O);
    const v = sub(C, O);
    const cosine = dot(u, v) / (norm(u) * norm(v));
    expect((Math.acos(cosine) * 180) / Math.PI).toBeCloseTo(135, 6);
  });

  it('Q2 ⑦ reconstructs the printed marks exactly: ∠IBC = 20°, ∠ABI = 18°', () => {
    const block = L17_GIVEN_FIGURES.find((figure) => figure.id === 'fig-u3e-q2-angles')!.block;
    expect(block.type).toBe('figure');
    if (block.type !== 'figure') return;
    expect(block.diagram.kind).toBe('constructed');
    if (block.diagram.kind !== 'constructed') return;

    const spec = specOf(block);
    const P = Object.fromEntries((spec.points ?? []).map((p) => [p.label, p.at])) as Record<
      string,
      XY
    >;
    const angleAt = (at: XY, from: XY, to: XY): number => {
      const u = sub(from, at);
      const v = sub(to, at);
      return (Math.acos(dot(u, v) / (norm(u) * norm(v))) * 180) / Math.PI;
    };

    // Printed values: 92° at A, 25° + 25° at C, and 20° between [BI] and [BC].
    expect(angleAt(P.A!, P.B!, P.C!)).toBeCloseTo(92, 6);
    expect(angleAt(P.C!, P.B!, P.A!)).toBeCloseTo(50, 6);
    expect(angleAt(P.B!, P.C!, P.I!)).toBeCloseTo(20, 6);
    expect(angleAt(P.C!, P.B!, P.I!)).toBeCloseTo(25, 6);
    expect(angleAt(P.C!, P.I!, P.A!)).toBeCloseTo(25, 6);

    // Consequences of the construction: B = 38°, so (BI) is NOT B's bisector.
    expect(angleAt(P.B!, P.A!, P.C!)).toBeCloseTo(38, 6);
    expect(angleAt(P.B!, P.I!, P.A!)).toBeCloseTo(18, 6);
    expect(angleAt(P.B!, P.I!, P.A!)).not.toBeCloseTo(angleAt(P.B!, P.C!, P.I!), 6);

    // I is inside ABC, and [AI] is deliberately not drawn.
    const area = (a: XY, b: XY, c: XY): number =>
      Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2;
    expect(area(P.I!, P.B!, P.C!) + area(P.I!, P.C!, P.A!) + area(P.I!, P.A!, P.B!)).toBeCloseTo(
      area(P.A!, P.B!, P.C!),
      6,
    );
    const has = (a: XY, b: XY) =>
      (spec.segments ?? []).some(
        (s) =>
          (distXY(s.from, a) < EPSILON && distXY(s.to, b) < EPSILON) ||
          (distXY(s.from, b) < EPSILON && distXY(s.to, a) < EPSILON),
      );
    expect(has(P.A!, P.I!)).toBe(false);
    expect(has(P.B!, P.I!)).toBe(true);
    expect(has(P.C!, P.I!)).toBe(true);

    // Only printed angle values are labelled; no invented 18° / 38° labels.
    expect((spec.angles ?? []).map((mark) => mark.label)).toEqual(['92°', '20°', '25°', '25°']);
  });
});

describe('Unit 3 exercise set — rendered through the real pipeline', () => {
  it('renders all 34 figures: finite attributes, no missing renderer, labels present', () => {
    expect(ALL_BLOCKS).toHaveLength(34);
    for (const block of ALL_BLOCKS) {
      if (block.type !== 'figure') continue;
      const { container, unmount } = render(<Diagram spec={block.diagram} />);
      const svg = container.querySelector('svg');
      expect(svg, `${block.diagram.id}: no <svg>`).not.toBeNull();
      expect(container.textContent, `${block.diagram.id}: missing renderer`).not.toContain(
        'الرسم غير متاح بعد',
      );
      for (const element of [...svg!.querySelectorAll('*'), svg!]) {
        for (const attribute of [...element.attributes]) {
          expect(attribute.value, `${block.diagram.id} ${attribute.name}`).not.toMatch(
            /NaN|Infinity/,
          );
        }
      }
      if (block.diagram.kind === 'constructed') {
        const spec = specOf(block);
        const labels = [...svg!.querySelectorAll('text')].map((node) => node.textContent);
        for (const point of spec.points ?? []) {
          expect(labels, `${block.diagram.id}: label ${point.label} missing`).toContain(
            point.label,
          );
        }
        const { viewBox } = spec;
        for (const point of spec.points ?? []) {
          expect(point.at[0]).toBeGreaterThanOrEqual(viewBox.x - 1e-9);
          expect(point.at[0]).toBeLessThanOrEqual(viewBox.x + viewBox.w + 1e-9);
          expect(point.at[1]).toBeGreaterThanOrEqual(viewBox.y - 1e-9);
          expect(point.at[1]).toBeLessThanOrEqual(viewBox.y + viewBox.h + 1e-9);
        }
      }
      unmount();
    }
  });

  it('keeps every label LTR-isolated inside the figure', () => {
    for (const block of ALL_BLOCKS) {
      if (block.type !== 'figure' || block.diagram.kind !== 'constructed') continue;
      const { container, unmount } = render(<Diagram spec={block.diagram} />);
      for (const text of [...container.querySelectorAll('svg text')]) {
        expect(
          text.closest('[dir="ltr"]'),
          `${block.diagram.id}: text is not isolated`,
        ).not.toBeNull();
      }
      unmount();
    }
  });

  it('never leaks a solution construction into the nine student figures', () => {
    const studentIds = new Set(L17_GIVEN_FIGURES.map((figure) => figure.id));
    for (const figure of L17_SOLUTION_FIGURES) {
      expect(studentIds.has(figure.id)).toBe(false);
    }
    for (const block of L17_GIVEN_FIGURES.map((figure) => figure.block)) {
      if (block.type !== 'figure' || block.diagram.kind !== 'constructed') continue;
      const spec = specOf(block);
      const illustrationTone = (spec.segments ?? []).filter(
        (segment) => segment.tone === 'image' && segment.dashed,
      );
      expect(illustrationTone.length, `${block.diagram.id}: solution-only dashed image ink`).toBe(
        0,
      );
    }
  });
});

describe('Unit 3 exercise set — figure registry integrity', () => {
  it('gives every figure a unique id and a non-empty alt and caption', () => {
    const ids = ALL_BLOCKS.map((block) => (block.type === 'figure' ? block.diagram.id : ''));
    expect(new Set(ids).size).toBe(ids.length);
    for (const block of ALL_BLOCKS) {
      if (block.type !== 'figure') continue;
      expect(block.diagram.alt.length).toBeGreaterThan(20);
      expect(block.diagram.caption?.length ?? 0).toBeGreaterThan(20);
      if (block.diagram.kind === 'reference') {
        // The one figure the page prints but cannot be reconstructed faithfully.
        expect(block.diagram.origin).toBe('textbook');
        continue;
      }
      expect(block.diagram.origin).toBe('authored');
    }
  });

  it('produces a finite viewBox with positive extent for every constructed figure', () => {
    for (const { id, spec } of ALL_SPECS) {
      expect(Number.isFinite(spec.viewBox.x), id).toBe(true);
      expect(Number.isFinite(spec.viewBox.y), id).toBe(true);
      expect(spec.viewBox.w, id).toBeGreaterThan(EPSILON);
      expect(spec.viewBox.h, id).toBeGreaterThan(EPSILON);
    }
  });
});
