# Diagram architecture

## Principle

This is an **extension point, not a geometry engine.**

The contract can already describe every kind of figure we anticipate, but only
the kind we are certain about (`image`) has a renderer. The first real textbook
pages will determine which geometry primitives are actually required — building
them now would mean inventing requirements.

## The contract

`DiagramSpec` (`src/content/schema.ts`) is a discriminated union on `kind`:

| `kind`        | Purpose                                   | Status          |
| ------------- | ----------------------------------------- | --------------- |
| `image`       | Scanned / exported textbook figures       | **Implemented** |
| `interactive` | Draggable / step-through figures          | **Implemented** |
| `constructed` | Declarative vector geometry, drawn as SVG | **Implemented** |
| `reference`   | Faithful «راجع الكتاب» placeholder        | **Implemented** |

### Registered renderers

| Key                      | Kind          | Used for                                                                                          |
| ------------------------ | ------------- | ------------------------------------------------------------------------------------------------- |
| `translation-figure`     | `constructed` | A shape and its image under a translation (Lessons 1–2, authored).                                |
| `grid-figure`            | `interactive` | Squared-paper figures: exact lattice points, optional reveals.                                    |
| `construction-figure`    | `interactive` | Step-by-step ruler-and-compass constructions (static if `steps` is empty).                        |
| `translation-playground` | `interactive` | Draggable point with a live, exactly computed image.                                              |
| `point-image-lab`        | `interactive` | Lesson 2: drag `M`, watch `M'`, the parallelogram and the flattened case.                         |
| `compass-lab`            | `interactive` | Lesson 2: the compass construction, as a stepper or as a static proof.                            |
| `lattice-placement`      | `interactive` | Lesson 2: student places a point on a sheet; feedback gives the method first.                     |
| `vector-chain`           | `interactive` | Lesson 2: successive translations of a triangle or a parallelogram.                               |
| `congruence-figure`      | `constructed` | Lesson 4: a plane figure with ticks, angle arcs, right angles, dashed images and lettered points. |
| `congruence-cases-lab`   | `interactive` | Lesson 4: the page-17 activity — pick a case, complete `ABC`, translate it by `N → M`.            |
| `case-justify-lab`       | `interactive` | Lesson 4: choose the congruence case that justifies each printed pair (reviewed as a set).        |
| `kite-pair-lab`          | `interactive` | Lesson 4: select the congruent pairs inside the kite (reviewed as a set).                         |
| `congruence-proof-lab`   | `interactive` | Lesson 4: the four parts of «تدرّب ③» as a guided proof (reviewed as a set).                      |

A renderer may draw a **textbook** figure only when every coordinate was read
from the scan and then verified arithmetically; that verification is written
down per figure (see `docs/LESSON-02-FIGURES.md`) and a fidelity test refuses
any redrawn textbook figure that is not on the verified list.

A figure that is **not** a reproduction must declare `origin: 'authored'` and
badge itself «رسم تعليمي من إعداد المنصّة». It may keep the printed relations
(incidence, order, equalities, which intersection is retained) but never claims
the printed distances. An `origin: 'textbook'` figure without a verification
record still has to stay a `reference` placeholder.

Shared fields on every variant:

| Field         | Required | Notes                                          |
| ------------- | -------- | ---------------------------------------------- |
| `id`          | yes      | Slug                                           |
| `alt`         | **yes**  | Arabic alternative text — schema rejects empty |
| `caption`     | no       | Arabic caption, rendered RTL under the figure  |
| `aspectRatio` | no       | Reserves space, prevents layout shift          |
| `source`      | no       | Textbook provenance for the figure             |

`image` additionally requires `src`, which **must be base-relative** (no leading
slash) so the GitHub Pages base path `/Interactive-Geometry-Grade8/` is applied
by `assetUrl()`. The schema enforces this, and a fidelity test checks it.

`constructed.construction` is intentionally an opaque record. We will **not**
fix the geometry vocabulary (points, segments, arcs, angle marks, tick marks…)
until real figures show us what is genuinely needed.

### Lesson 2 lab parameters

All four labs validate their own `spec.params` and return `null` on bad input,
so a malformed figure degrades to nothing rather than to a wrong drawing.

`point-image-lab`

| Key                         | Type                       | Notes                                                       |
| --------------------------- | -------------------------- | ----------------------------------------------------------- |
| `a`, `b`, `m`, `general`    | `[number, number]`         | Free point `M`, and the position «الحالة العامة».           |
| `collinear`                 | `[number, number] \| null` | A position exactly on `(AB)`; enables the one-click switch. |
| `bounds`                    | `{minX,maxX,minY,maxY}`    | Drawing window.                                             |
| `snap`                      | `number`                   | Drag/slider step.                                           |
| `showGrid`, `showDiagonals` | `boolean`                  | Grid, and the two diagonals with the midpoint.              |

`compass-lab`

| Key            | Type                        | Notes                                              |
| -------------- | --------------------------- | -------------------------------------------------- |
| `h`, `g`, `m`  | `[number, number]`          | Givens: `G → H` is the translation.                |
| `steps`        | `string[]`                  | Construction captions; one per stepper position.   |
| `proofStep`    | `number \| null`            | Which step the proof view starts on.               |
| `rejectedNote` | `string`                    | Explanation shown with the rejected intersection.  |
| `mode`         | `'construction' \| 'proof'` | `proof` shows everything static, with no controls. |
| `proofCaption` | `string \| null`            | The proof sentence shown in `proof` mode.          |

`lattice-placement`

| Key            | Type                                                  | Notes                                                                           |
| -------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------- |
| `cols`, `rows` | `number`                                              | Printed sheet extent, `0…cols` × `0…rows`.                                      |
| `gridStyle`    | `'solid' \| 'dashed'`                                 | Page-10 sheet is solid, page 8 dashed.                                          |
| `segments`     | `{from,to,dashed?}[]`                                 | Printed straight lines (e.g. page 8's oblique line).                            |
| `points`       | `{x,y,label?,tone?}[]`                                | Printed givens.                                                                 |
| `tasks`        | `{id,prompt,label,answer,hint,success,revealAfter}[]` | One placement each; the answer is only announced on success or explicit reveal. |
| `instruction`  | `string`                                              | Method reminder, never the answer.                                              |
| `extend`       | `{left,right,bottom,top}`                             | Extra notebook squares outside the printed sheet.                               |

`vector-chain`

Two modes. `triangle` takes `{a,b,c,captions,finalNote}`; `parallelogram` takes
`{a,b,c,d,tasks:[{id,label,from,to,applyTo,imageLabel,note}]}`.

## Dispatch

`<Diagram spec>` (`src/components/diagram/Diagram.tsx`) contains no geometry
logic at all. It switches on `spec.kind`, looks the renderer up in the registry,
and delegates. Every variant is wrapped in `<FigureFrame>`.

If a renderer is not registered, the figure degrades to a visible, accessible
notice showing the Arabic `alt` text and the missing renderer key. **An
unimplemented figure can never break a lesson.**

## Mobile-friendliness

Built in from the start, in `FigureFrame.module.css`:

- fluid width, never overflows the viewport (`max-width: 100%`),
- `aspect-ratio` box reserves vertical space so nothing jumps while loading,
- images are `object-fit: contain`, `loading="lazy"`, `decoding="async"`,
- the canvas is `direction: ltr; unicode-bidi: isolate` (diagrams draw LTR),
  while the caption stays in the page's Arabic RTL flow,
- reduced padding under 600px.

Display maths scrolls horizontally rather than breaking the page layout.

## Adding a renderer later

1. Write the component under `src/components/diagram/renderers/`:

   ```tsx
   // src/components/diagram/renderers/TriangleRenderer.tsx
   import type { ConstructedDiagram } from '@/content/schema';

   export function TriangleRenderer({ spec }: { spec: ConstructedDiagram }) {
     // read spec.construction, return responsive <svg viewBox="…">
   }
   ```

2. Register it in `src/components/diagram/renderers/index.ts`:

   ```ts
   import { registerConstructedRenderer } from '../registry';
   import { TriangleRenderer } from './TriangleRenderer';

   registerConstructedRenderer('triangle', TriangleRenderer);
   ```

   That file is imported once from `src/main.tsx`, so registration is global.

3. Author content referencing the key:

   ```ts
   { type: 'figure', diagram: { kind: 'constructed', id: 'fig-1',
     alt: 'مثلث قائم الزاوية', renderer: 'triangle', construction: { /* … */ } } }
   ```

No change to `Diagram.tsx`, routes, or the schema is required.

## Images

When real textbook figures arrive, place them under `public/diagrams/<unit>/`
and reference them base-relative:

```ts
{ kind: 'image', id: 'u1-fig-3', alt: 'مثلث قائم الزاوية ABC',
  src: 'diagrams/unit-01/fig-3.svg', aspectRatio: 4 / 3 }
```

Prefer SVG where available — it stays crisp on mobile and scales without
bandwidth cost. No image files exist in this repository yet.
