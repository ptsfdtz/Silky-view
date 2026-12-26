export const effects = [
  { id: "circle", name: "圆形扩散" },
  { id: "wipe", name: "水平展开" },
  { id: "fade", name: "柔和淡入" },
] as const;

export type Effect = (typeof effects)[number]["id"];
export type Theme = "light" | "dark";
export type Point = { x: number; y: number };

export function resolveTheme(saved: string | null, prefersDark: boolean): Theme {
  return saved === "light" || saved === "dark" ? saved : prefersDark ? "dark" : "light";
}

export function origin(point: Point | undefined, width: number, height: number) {
  const x = Math.min(width, Math.max(0, point?.x ?? width / 2));
  const y = Math.min(height, Math.max(0, point?.y ?? height / 2));
  const radius = Math.ceil(Math.hypot(Math.max(x, width - x), Math.max(y, height - y)));
  return { x, y, radius };
}

export function stylesFor(effect: Effect, duration: number) {
  const frames = {
    circle: "from { clip-path: circle(0 at var(--x) var(--y)); }\n  to { clip-path: circle(var(--r) at var(--x) var(--y)); }",
    wipe: "from { clip-path: inset(0 100% 0 0); }\n  to { clip-path: inset(0); }",
    fade: "from { opacity: 0; }\n  to { opacity: 1; }",
  };
  return `::view-transition-group(root) { animation-duration: ${duration}ms; }
::view-transition-old(root) {
  animation: none;
  mix-blend-mode: normal;
}
::view-transition-new(root) {
  animation: silky ${duration}ms cubic-bezier(.22,.72,.15,1) both;
  mix-blend-mode: normal;
}
@keyframes silky {
  ${frames[effect]}
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(root),
  ::view-transition-new(root) { animation: none; }
}`;
}

// The exported example runs independently in a blank HTML file.
export function snippet(effect: Effect, duration: number) {
  return `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Silky View</title>
<style>
:root { color-scheme: light; background: #f6f8fc; color: #17213a; }
:root.dark { color-scheme: dark; background: #10182b; color: white; }
body { display: grid; place-items: center; min-height: 100dvh; margin: 0; }
button { padding: 1em 2em; color: inherit; background: transparent; border: 1px solid; border-radius: 2em; }
${stylesFor(effect, duration)}
</style>
<button type="button">切换明暗主题</button>
<script>
const root = document.documentElement;
document.querySelector("button").onclick = event => {
  const x = event.detail ? event.clientX : innerWidth / 2;
  const y = event.detail ? event.clientY : innerHeight / 2;
  const r = Math.ceil(Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y)));
  root.style.setProperty("--x", x + "px");
  root.style.setProperty("--y", y + "px");
  root.style.setProperty("--r", r + "px");
  const apply = () => { root.classList.toggle("dark"); };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
  } else {
    document.startViewTransition(apply).ready.catch(() => {});
  }
};
</script>
</html>`;
}
