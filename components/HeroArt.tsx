'use client';

import { useEffect, useRef, useState } from 'react';

// Ninety-eight pieces: first the lines of a document, then the Codon Labs symbol.
// Both shapes use the same unit, so every piece has one place in each.
const COLS = 13;
const ROWS = 14;
const BLEED = 0.15; // extra canvas on each side, so moving pieces are never cut off (matches .hero-art canvas)

const lines = [6, 12, 11, 12, 7, 12, 10, 12, 11, 5];
const checked = [2, 3]; // the two lines that get marked

const inSymbol = (c: number, r: number) => {
  if (r >= 5 && r <= 8) return c < 4;
  if (r === 4 || r === 9) return false;
  const dy = r < 4 ? 3.5 - r : r - 9.5;
  return c >= 4 || Math.hypot(3.5 - c, dy) <= 4; // the two rounded corners
};
const symbol = Array.from({ length: 14 * 11 }, (_, i) => ({ c: i % 11, r: Math.floor(i / 11) })).filter(({ c, r }) => inSymbol(c, r));
const pieces = lines
  .flatMap((n, row) => Array.from({ length: n }, (_, col) => ({ row, col })))
  .map((d, i) => ({
    line: d.row,
    col: d.col,
    from: { x: d.col + 0.5, y: d.row * 1.42 + 0.6 },
    to: { x: symbol[i].c + 1, y: symbol[i].r + 0.5 },
    square: symbol[i].r >= 5 && symbol[i].r <= 8,
    late: ((i * 37) % 98) / 98,
  }));

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

// Seconds. The page is written once, then time jumps from `loop` back to `write`.
const T = { write: 1.7, mark: 2.1, form: 3.7, back: 9.6, loop: 11.4 };
const LOOP_SHIFT = T.loop - T.write;

export default function HeroArt() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const wake = useRef(() => {});
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = getComputedStyle(el);
    const ink = css.getPropertyValue('--piece');
    const accent = css.getPropertyValue('--mark');
    const marker = css.getPropertyValue('--marker');
    const push = pieces.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    const mouse = { x: -1e4, y: -1e4 };
    let unit = 0;
    let edge = 0;
    let time = still ? T.back - 1 : 0;
    let last = 0;
    let frame = 0;
    let seen = false;

    const size = () => {
      const { width, height } = el.getBoundingClientRect();
      const d = Math.min(devicePixelRatio, 2);
      el.width = width * d;
      el.height = height * d;
      const box = width / (1 + 2 * BLEED);
      unit = box / COLS;
      edge = box * BLEED;
      ctx.setTransform(d, 0, 0, d, edge * d, edge * d);
      paint(0);
    };

    const paint = (dt: number) => {
      ctx.clearRect(-edge, -edge, el.width, el.height);

      // The marker runs across two lines, then lifts as the pieces leave
      const sweep = ease(clamp((time - T.mark) / 0.8));
      ctx.fillStyle = marker;
      ctx.globalAlpha = 1 - clamp((time - T.form + 0.1) / 0.35);
      checked.forEach((row, i) => {
        const w = clamp(sweep * 2 - i) * (lines[row] + 0.3);
        if (w > 0 && ctx.globalAlpha > 0) ctx.fillRect(-0.15 * unit, (row * 1.42 + 0.12) * unit, w * unit, 0.96 * unit);
      });

      pieces.forEach((p, i) => {
        const written = still ? 1 : clamp((time - 0.15 - p.line * 0.12 - p.col * 0.022) / 0.22);
        const go = ease(clamp((time - T.form - p.late * 0.7) / 1.1));
        const home = ease(clamp((time - T.back - p.late * 0.6) / 1.1));
        const k = go - home;
        const arc = Math.sin(Math.PI * k) * (p.late - 0.5) * 3;
        const x = (p.from.x + (p.to.x - p.from.x) * k + arc) * unit;
        const y = (p.from.y + (p.to.y - p.from.y) * k - Math.abs(arc) * 0.5) * unit;

        // Pieces move out of the way of the pointer and spring back
        const o = push[i];
        if (dt) {
          const dx = x + o.x - mouse.x;
          const dy = y + o.y - mouse.y;
          const dist = Math.hypot(dx, dy) || 1;
          const force = Math.max(0, 1 - dist / (unit * 3)) * unit * 120;
          o.vx = (o.vx + ((dx / dist) * force - o.x * 130) * dt) * Math.exp(-13 * dt);
          o.vy = (o.vy + ((dy / dist) * force - o.y * 130) * dt) * Math.exp(-13 * dt);
          o.x += o.vx * dt;
          o.y += o.vy * dt;
        }

        // Once the symbol is whole, a single ripple passes through it
        const ripple = Math.exp(-(((time - 6.4) * 9 - Math.hypot(p.to.x - 3, p.to.y - 7)) ** 2) / 3);
        const w = unit * (0.8 + 0.07 * k - 0.22 * ripple * k);
        const h = unit * (0.42 + 0.45 * k - 0.22 * ripple * k);
        ctx.globalAlpha = written;
        const onMarker = checked.includes(p.line) && time < T.form + p.late * 0.7 && p.col + 0.5 < (sweep * 2 - checked.indexOf(p.line)) * lines[p.line];
        ctx.fillStyle = onMarker ? '#10151F' : p.square && k > 0.5 ? accent : ink;
        ctx.beginPath();
        ctx.roundRect(x + o.x - w / 2, y + o.y - h / 2, w, h, unit * 0.08);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      if (!paused.current) time += dt;
      if (time > T.loop) time -= LOOP_SHIFT;
      paint(dt);
      const settling = push.some((o) => Math.abs(o.x) + Math.abs(o.y) + Math.abs(o.vx) > 0.2);
      frame = seen && (!paused.current || settling || mouse.x > -1e4) ? requestAnimationFrame(tick) : 0;
    };
    wake.current = () => {
      if (still || frame || !seen) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      mouse.x = e.clientX - r.left - edge;
      mouse.y = e.clientY - r.top - edge;
      wake.current();
    };
    const leave = () => {
      mouse.x = mouse.y = -1e4;
    };
    const ro = new ResizeObserver(size);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      wake.current();
    });
    ro.observe(el);
    io.observe(el);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toggle = () => {
    paused.current = !paused.current;
    setStopped(paused.current);
    wake.current();
  };

  return (
    <div className="hero-art">
      <canvas ref={canvas} aria-hidden="true" />
      <button type="button" onClick={toggle} aria-label={stopped ? 'Play animation' : 'Pause animation'}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          {stopped ? <path d="M4 2.5L13 8L4 13.5Z" /> : <path d="M3.5 2.5H6.5V13.5H3.5ZM9.5 2.5H12.5V13.5H9.5Z" />}
        </svg>
      </button>
    </div>
  );
}
