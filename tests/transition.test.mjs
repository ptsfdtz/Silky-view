import test from "node:test";
import assert from "node:assert/strict";
import { effects, origin, resolveTheme, snippet, stylesFor } from "../src/app/transition.ts";

test("saved preferences override the system, invalid values fall back", () => {
  assert.equal(resolveTheme("dark", false), "dark");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("old-value", false), "light");
  assert.equal(resolveTheme(null, true), "dark");
});

test("the reveal reaches all four corners in both orientations", () => {
  for (const [w, h] of [[390, 844], [844, 390], [1366, 850]]) {
    for (const point of [undefined, { x: 0, y: 0 }, { x: w - 30, y: 28 }, { x: 22.2, y: 97.5 }]) {
      const { x, y, radius } = origin(point, w, h);
      for (const cornerX of [0, w]) {
        for (const cornerY of [0, h]) {
          assert.ok(Math.hypot(x - cornerX, y - cornerY) <= radius);
        }
      }
    }
  }
});

test("each exported example contains the selected effect, timing and fallback", () => {
  const expected = { circle: "circle(", fade: "opacity: 0", wipe: "inset(" };
  for (const { id } of effects) {
    for (const duration of [200, 600, 1200]) {
      const css = stylesFor(id, duration);
      assert.ok(css.includes(expected[id]));
      assert.ok(css.includes("silky " + duration + "ms"));
      const html = snippet(id, duration);
      assert.ok(html.includes(css));
      assert.ok(html.includes("!document.startViewTransition"));
      assert.ok(html.includes("prefers-reduced-motion: reduce"));
      assert.doesNotMatch(html, /https?:\/\//);
    }
  }
});
