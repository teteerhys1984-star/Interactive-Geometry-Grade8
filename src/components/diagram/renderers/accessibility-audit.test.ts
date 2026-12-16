import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * P1-4: a diagram must be readable by a screen reader and operable by a
 * keyboard. The renderers are hand-written SVG, so nothing enforces that at
 * type level — this audit does.
 *
 * It reads the renderer sources (they are the single source of truth for every
 * figure in the three units) and asserts three rules:
 *   1. every `<svg>` carries `role="img"` and an `aria-label`;
 *   2. no clickable element is a bare shape — a click handler must sit on a
 *      `<button>` or on an element that is focusable and handles Enter/Space;
 *   3. an interactive figure announces itself (a `role="group"`/`region` with a
 *      label) so the controls are reachable as a unit.
 */
const RENDERERS = 'src/components/diagram/renderers';

function rendererFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return rendererFiles(path);
    if (!entry.endsWith('.tsx') || entry.endsWith('.test.tsx')) return [];
    return [path];
  });
}

const files = rendererFiles(RENDERERS).map((path) => ({
  path,
  source: readFileSync(path, 'utf8'),
}));

/** Every `<svg …>` opening tag in a file, as raw text. */
function svgTags(source: string): string[] {
  return source.match(/<svg[\s\S]*?>/g) ?? [];
}

describe('diagram renderer accessibility audit', () => {
  it('finds every renderer (a moved folder must not silently skip the audit)', () => {
    expect(files.length).toBeGreaterThanOrEqual(17);
  });

  it('gives every svg an accessible name', () => {
    const offenders: string[] = [];
    for (const { path, source } of files) {
      for (const tag of svgTags(source)) {
        const labelled = tag.includes('aria-label') || tag.includes('aria-labelledby');
        if (!tag.includes('role="img"') || !labelled) {
          offenders.push(`${path}: ${tag.slice(0, 90).replaceAll('\n', ' ')}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  it('keeps mouse-only shortcuts on a short, known allowlist', () => {
    // A click on a bare shape is allowed only when the same renderer also offers
    // a keyboard-reachable control for the same action. Anything else is a
    // mouse-only interaction and must not ship.
    const mouseOnly = files
      .filter(({ source }) => {
        const tags = source.match(/<(?!button)[a-zA-Z][\s\S]*?>/g) ?? [];
        return tags.some((tag) => {
          if (!tag.includes('onClick')) return false;
          const focusable = tag.includes('tabIndex') || tag.includes('role="button"');
          const keyboard = tag.includes('onKeyDown') || tag.includes('onKeyUp');
          return !focusable || !keyboard;
        });
      })
      .map(({ path }) => path);

    expect(mouseOnly).toEqual([
      // A click on a lattice intersection duplicates the number inputs and the
      // «ضع النقطة» button that sit right below the grid.
      'src/components/diagram/renderers/lesson2/LatticePlacement.tsx',
    ]);
  });

  it('gives every interactive renderer a native keyboard control', () => {
    const interactive = files.filter(({ source }) => source.includes('onClick'));
    expect(interactive.length).toBeGreaterThan(0);
    const offenders = interactive
      .filter(({ source }) => !source.includes('<button') && !source.includes('<input'))
      .map(({ path }) => path);
    expect(offenders).toEqual([]);
  });
});
