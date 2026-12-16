import { pickClickOutcome, seaAt, type ClickOutcome, type SeaTone } from "./sea-logic";
import { BABY_OPEN, BABY_SQUEEZE, FISH_A, FISH_B, JELLY_OPEN, JELLY_SQUEEZE, PALETTE } from "./sprites";

export type Sea = { stop: () => void; setPaused: (next: boolean) => void };

export type SeaClock = number | "timelapse" | "now";

declare global {
  interface Window {
    seaClock?: SeaClock;
    onSeaClick?: (x: number, y: number, roll?: number) => ClickOutcome;
  }
}

type Bubble = { x: number; y: number; r: number; vy: number; p: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number };
type Fish = { x: number; y: number; dir: number; speed: number; p: number };
type Ring = { x: number; y: number; r: number; life: number };
type Baby = { x: number; y: number; vx: number; vy: number; ox: number; oy: number; nextPulse: number; squeezeUntil: number };
type Snow = { x: number; y: number; r: number; s: number; a: number; p: number };

const VIDEO_SRC = "/media/ocean-bubbles-540.mp4";
const SCALE = 3;
const MAX_FISH = 6;
const MAX_BABIES = 3;
const MAX_SIZE = 1.12;

const rand = (a: number, b: number) => a + Math.random() * (b - a);

function makeSprite(rows: string[]): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = rows[0].length;
  c.height = rows.length;
  const x = c.getContext("2d");
  if (!x) return c;
  rows.forEach((row, j) => {
    [...row].forEach((ch, i) => {
      const color = PALETTE[ch];
      if (color) {
        x.fillStyle = color;
        x.fillRect(i, j, 1, 1);
      }
    });
  });
  return c;
}

export function runSea(canvas: HTMLCanvasElement): Sea | null {
  const ctxOrNull = canvas.getContext("2d");
  const host = canvas.parentElement;
  if (!ctxOrNull || !host) return null;
  const ctx = ctxOrNull;
  const hostEl = host;

  const dev = process.env.NODE_ENV !== "production";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const wantsVideo = !reduce && !conn?.saveData && matchMedia("(min-width: 768px)").matches;

  const SPR = {
    jOpen: makeSprite(JELLY_OPEN),
    jSqueeze: makeSprite(JELLY_SQUEEZE),
    bOpen: makeSprite(BABY_OPEN),
    bSqueeze: makeSprite(BABY_SQUEEZE),
    fA: makeSprite(FISH_A),
    fB: makeSprite(FISH_B),
  };

  let W = 0;
  let H = 0;
  const snow: Snow[] = Array.from({ length: 160 }, () => ({
    x: rand(0, 1), y: rand(0, 1), r: rand(0.4, 1.8), s: rand(0.02, 0.12), a: rand(0.15, 0.6), p: rand(0, 6.28),
  }));
  const bubbles: Bubble[] = [];
  const sparks: Spark[] = [];
  const fishes: Fish[] = [];
  const rings: Ring[] = [];
  const babies: Baby[] = [];
  const jelly = {
    x: 0, y: 0, vx: 0, vy: 0, squeezeUntil: 0, nextPulse: 0, tx: 0, ty: 0, nextWander: 0, fedUntil: 0, size: 1,
    summon: null as null | { x: number; y: number; until: number },
  };

  let video: HTMLVideoElement | null = null;
  let videoOn = false;
  let lastFilter = "";
  let paused = false;

  const clampX = (x: number) => Math.max(30, Math.min(W - 30, x));
  const clampY = (y: number, top: number) => Math.max(top, Math.min(H - 60, y));

  function resize() {
    if (canvas.clientWidth === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const first = W === 0;
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (first) {
      jelly.x = W * 0.68;
      jelly.y = H * 0.42;
      jelly.tx = jelly.x;
      jelly.ty = jelly.y;
    }
    jelly.x = clampX(jelly.x);
    jelly.y = clampY(jelly.y, 70);
    jelly.tx = clampX(jelly.tx);
    jelly.ty = clampY(jelly.ty, 70);
    for (const f of fishes) {
      f.x = clampX(f.x);
      f.y = clampY(f.y, 80);
    }
    for (const b of babies) {
      b.x = clampX(b.x);
      b.y = clampY(b.y, 40);
    }
    if (jelly.summon) {
      jelly.summon.x = clampX(jelly.summon.x);
      jelly.summon.y = clampY(jelly.summon.y, 70);
    }
    draw(performance.now());
  }

  function addBubble(x: number, y: number, big: boolean) {
    bubbles.push({ x, y, r: big ? rand(2, 4.5) : rand(1, 2.6), vy: rand(0.4, 1.1), p: rand(0, 6.28) });
  }

  function burst(x: number, y: number, count: number, speed: [number, number], lift: number, life: number) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, 6.28);
      const s = rand(speed[0], speed[1]);
      sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - lift, life });
    }
  }

  function addFish(x: number, y: number) {
    if (fishes.length >= MAX_FISH) fishes.shift();
    fishes.push({ x, y, dir: Math.random() < 0.5 ? 1 : -1, speed: rand(0.5, 0.8), p: rand(0, 6.28) });
  }

  function splash(x: number, y: number) {
    rings.push({ x, y, r: 3, life: 1 }, { x, y, r: -10, life: 1.25 });
    for (let i = 0; i < 12; i++) addBubble(x + rand(-14, 14), y + rand(-10, 10), Math.random() < 0.3);
    burst(x, y, 8, [1, 2.6], 0.6, 0.8);
  }

  function addBaby(x: number, y: number) {
    if (babies.length >= MAX_BABIES) babies.shift();
    const side = Math.random() < 0.5 ? -1 : 1;
    babies.push({ x, y, vx: 0, vy: -1.5, ox: side * rand(34, 52), oy: rand(10, 36), nextPulse: 0, squeezeUntil: 0 });
    burst(x, y, 14, [0.6, 2], 0, 1);
  }

  function onSeaClick(x: number, y: number, roll = Math.random()): ClickOutcome {
    const outcome = pickClickOutcome(roll);
    if (outcome === "splash") splash(x, y);
    else if (outcome === "fish") {
      addFish(x, y);
      jelly.summon = null;
      for (let i = 0; i < 5; i++) addBubble(x + rand(-8, 8), y + rand(-8, 8), false);
    } else if (outcome === "come") {
      jelly.summon = { x, y, until: performance.now() + 8000 };
      rings.push({ x, y, r: 2, life: 0.7 });
    } else addBaby(x, y);
    if (reduce) draw(performance.now());
    return outcome;
  }

  function currentHour(t: number): number {
    const clock = dev ? (window.seaClock ?? "now") : "now";
    if (typeof clock === "number") return clock;
    if (clock === "timelapse") return (t / 2000) % 24;
    const d = new Date();
    return d.getHours() + d.getMinutes() / 60;
  }

  function drawWater(t: number, sea: SeaTone) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, sea.c[0]);
    g.addColorStop(0.22, sea.c[1]);
    g.addColorStop(0.55, sea.c[2]);
    g.addColorStop(1, sea.c[3]);
    ctx.clearRect(0, 0, W, H);
    if (videoOn && video) {
      const f = `brightness(${sea.vb.toFixed(2)}) saturate(${(0.7 + sea.vb * 0.3 + sea.warm * 0.3).toFixed(2)}) sepia(${(sea.warm * 0.75).toFixed(2)})`;
      if (f !== lastFilter) {
        video.style.filter = f;
        lastFilter = f;
      }
      ctx.globalAlpha = sea.ta;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    const fx = videoOn ? 0.45 : 1;
    const [rr, rg, rb] = sea.rc;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 26; i++) {
      const x = ((i * 97 + t * 0.012 * ((i % 3) + 1)) % (W + 200)) - 100;
      const y = 18 + Math.sin(t * 0.0012 + i) * 8 + (i % 4) * 14;
      ctx.fillStyle = `rgba(${rr},${rg},${rb},${(0.02 + (i % 3) * 0.012) * (1 - sea.night * 0.6) * fx})`;
      ctx.beginPath();
      ctx.ellipse(x, y, 70 + (i % 5) * 18, 5 + (i % 3) * 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 7; i++) {
      const base = W * (0.08 + i * 0.14) + Math.sin(t * 0.00025 + i * 1.7) * 50;
      const spread = 60 + (i % 3) * 40;
      const grad = ctx.createLinearGradient(0, 0, 0, H * 0.85);
      const a = sea.ray * (0.75 + 0.35 * Math.sin(t * 0.0006 + i)) * fx;
      grad.addColorStop(0, `rgba(${rr},${rg},${rb},${a})`);
      grad.addColorStop(1, `rgba(${rr},${rg},${rb},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(base - 18, 0);
      ctx.lineTo(base + 22, 0);
      ctx.lineTo(base + spread + 60, H * 0.85);
      ctx.lineTo(base - spread + 60, H * 0.85);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    for (const s of snow) {
      s.y += (s.s / H) * 6;
      if (s.y > 1.02) {
        s.y = -0.02;
        s.x = Math.random();
      }
      const x = s.x * W + Math.sin(t * 0.0004 + s.p) * 10;
      const y = s.y * H;
      if (sea.night > 0.5 && s.p < 1.2) {
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.0015 + s.p * 5));
        ctx.fillStyle = `rgba(120,230,255,${tw * sea.night * 0.9})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r + 0.6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(220,240,255,${s.a * (1 - s.y * 0.5) * (1 - sea.night * 0.55) * fx})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const v = ctx.createRadialGradient(W * 0.55, H * 0.35, H * 0.2, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(1,8,18,.55)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
  }

  function drawBubbles() {
    ctx.strokeStyle = "rgba(220,245,255,.5)";
    ctx.lineWidth = 1;
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.y -= b.vy;
      b.x += Math.sin(b.y * 0.05 + b.p) * 0.3;
      if (b.y < -10) {
        bubbles.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (Math.random() < 0.03) addBubble(rand(0, W), H + 5, false);
  }

  function updateFish(t: number) {
    for (let i = fishes.length - 1; i >= 0; i--) {
      const f = fishes[i];
      f.x += f.dir * f.speed;
      f.y += Math.sin(t * 0.003 + f.p) * 0.35;
      if (f.x < 30) {
        f.x = 30;
        f.dir = 1;
      } else if (f.x > W - 30) {
        f.x = W - 30;
        f.dir = -1;
      }
      f.y = clampY(f.y, 80);
      if (Math.random() < 0.004) f.dir *= -1;
      if (Math.hypot(f.x - jelly.x, f.y - (jelly.y + 6)) < 30) {
        fishes.splice(i, 1);
        jelly.fedUntil = t + 700;
        jelly.size = Math.min(MAX_SIZE, jelly.size + 0.02);
        for (let k = 0; k < 6; k++) addBubble(f.x + rand(-6, 6), f.y + rand(-6, 6), true);
        burst(f.x, f.y, 10, [0.8, 2.2], 0, 1);
      }
    }
  }

  function drawFish(t: number) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (const f of fishes) {
      const spr = Math.floor(t / 180 + f.p) % 2 ? SPR.fA : SPR.fB;
      const w = spr.width * 3;
      const h = spr.height * 3;
      ctx.save();
      ctx.translate(Math.round(f.x), Math.round(f.y));
      ctx.scale(f.dir, 1);
      ctx.drawImage(spr, -w / 2, -h / 2, w, h);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawSparks() {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= 0.03;
      if (p.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.fillStyle = `rgba(200,240,255,${p.life})`;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 3, 3);
    }
  }

  function drawRings() {
    ctx.lineWidth = 1.5;
    for (let i = rings.length - 1; i >= 0; i--) {
      const g = rings[i];
      g.r += 1.5;
      g.life -= 0.022;
      if (g.life <= 0) {
        rings.splice(i, 1);
        continue;
      }
      if (g.r <= 0) continue;
      ctx.strokeStyle = `rgba(220,245,255,${Math.min(1, g.life) * 0.55})`;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.r, g.r * 0.8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function updateBabies(t: number) {
    for (const b of babies) {
      const tx = jelly.x + b.ox;
      const ty = jelly.y + b.oy;
      if (t > b.nextPulse) {
        const dx = tx - b.x;
        const dy = ty - b.y;
        const d = Math.hypot(dx, dy);
        if (d > 6) {
          const k = Math.min(2.4, 0.5 + d * 0.012);
          b.vx += (dx / d) * k;
          b.vy += (dy / d) * k;
          b.squeezeUntil = t + 200;
        }
        b.nextPulse = t + rand(600, 900);
      }
      b.vx *= 0.94;
      b.vy *= 0.94;
      b.vy += 0.01;
      b.x += b.vx;
      b.y += b.vy;
    }
  }

  function drawBabies(t: number, sea: SeaTone) {
    for (const b of babies) {
      const spr = t < b.squeezeUntil ? SPR.bSqueeze : SPR.bOpen;
      const w = spr.width * 2;
      const h = spr.height * 2;
      const glow = ctx.createRadialGradient(b.x, b.y - 4, 2, b.x, b.y - 4, 26);
      glow.addColorStop(0, `rgba(190,235,255,${0.3 + sea.night * 0.3})`);
      glow.addColorStop(1, "rgba(190,235,255,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(b.x - 30, b.y - 32, 60, 60);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 0.92;
      ctx.drawImage(spr, Math.round(b.x - w / 2), Math.round(b.y - h / 2), w, h);
      ctx.restore();
    }
  }

  function updateJelly(t: number) {
    let prey: Fish | null = null;
    let best = Infinity;
    for (const f of fishes) {
      const d = Math.hypot(f.x - jelly.x, f.y - jelly.y);
      if (d < best) {
        best = d;
        prey = f;
      }
    }
    const sm = jelly.summon;
    if (sm && (t > sm.until || Math.hypot(sm.x - jelly.x, sm.y - jelly.y) < 18)) jelly.summon = null;
    if (jelly.summon) {
      jelly.tx = jelly.summon.x;
      jelly.ty = jelly.summon.y;
    } else if (prey) {
      jelly.tx = prey.x;
      jelly.ty = prey.y - 6;
    } else if (t > jelly.nextWander) {
      jelly.tx = W * rand(0.45, 0.85);
      jelly.ty = H * rand(0.2, 0.6);
      jelly.nextWander = t + rand(6000, 9000);
    }
    if (t > jelly.nextPulse) {
      const dx = jelly.tx - jelly.x;
      const dy = jelly.ty - jelly.y;
      const d = Math.hypot(dx, dy);
      if (d > 10) {
        const k = Math.min(3.4, 0.9 + d * 0.012);
        jelly.vx += (dx / d) * k;
        jelly.vy += (dy / d) * k;
        jelly.squeezeUntil = t + 260;
      }
      jelly.nextPulse = t + (prey || jelly.summon ? 520 : 1300);
    }
    jelly.vx *= 0.955;
    jelly.vy *= 0.955;
    jelly.vy += 0.012;
    jelly.x = clampX(jelly.x + jelly.vx);
    jelly.y = clampY(jelly.y + jelly.vy, 70);
  }

  function drawJelly(t: number, sea: SeaTone) {
    const spr = t < jelly.squeezeUntil ? SPR.jSqueeze : SPR.jOpen;
    const sc = SCALE * jelly.size;
    const w = spr.width * sc;
    const h = spr.height * sc;
    const fed = t < jelly.fedUntil ? (jelly.fedUntil - t) / 700 : 0;
    const glow = ctx.createRadialGradient(jelly.x, jelly.y - 8, 3, jelly.x, jelly.y - 8, 60);
    glow.addColorStop(0, `rgba(170,225,255,${0.28 + sea.night * 0.3 + fed * 0.4})`);
    glow.addColorStop(1, "rgba(170,225,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(jelly.x - 70, jelly.y - 75, 140, 140);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 0.92;
    ctx.drawImage(spr, Math.round(jelly.x - w / 2), Math.round(jelly.y - h / 2), w, h);
    ctx.restore();
  }

  function draw(t: number) {
    if (W === 0 || H === 0) return;
    const sea = seaAt(currentHour(t));
    drawWater(t, sea);
    drawRings();
    drawBubbles();
    updateFish(t);
    updateJelly(t);
    updateBabies(t);
    drawFish(t);
    drawSparks();
    drawBabies(t, sea);
    drawJelly(t, sea);
  }

  let raf = 0;
  let heroInView = true;
  let pageVisible = !document.hidden;
  const loop = (t: number) => {
    draw(t);
    raf = requestAnimationFrame(loop);
  };

  function sync() {
    const on = heroInView && pageVisible && !paused;
    if (on && !reduce && raf === 0) raf = requestAnimationFrame(loop);
    if (!on && raf !== 0) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (video) {
      if (on) video.play().catch(() => {});
      else video.pause();
    }
  }

  function onScroll() {
    const next = window.scrollY < hostEl.offsetHeight;
    if (next !== heroInView) {
      heroInView = next;
      sync();
    }
  }

  function onVisibility() {
    pageVisible = !document.hidden;
    sync();
  }

  function setPaused(next: boolean) {
    paused = next;
    sync();
  }

  function onPointerDown(e: PointerEvent) {
    if (paused) return;
    const r = canvas.getBoundingClientRect();
    onSeaClick(e.clientX - r.left, e.clientY - r.top);
  }

  if (wantsVideo) {
    const v = document.createElement("video");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.autoplay = true;
    v.preload = "auto";
    v.setAttribute("aria-hidden", "true");
    v.className = "absolute inset-0 h-full w-full object-cover transition-[filter] duration-1000 ease-linear print:hidden";
    v.src = VIDEO_SRC;
    v.addEventListener("playing", () => {
      videoOn = true;
    });
    v.addEventListener("error", () => {
      videoOn = false;
      v.remove();
      video = null;
    });
    canvas.before(v);
    video = v;
  }

  resize();
  onScroll();
  sync();

  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("pointerdown", onPointerDown);
  if (dev) {
    window.seaClock = window.seaClock ?? "now";
    window.onSeaClick = onSeaClick;
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    sizeObserver.disconnect();
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("pointerdown", onPointerDown);
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
      video.remove();
      video = null;
    }
    if (dev) delete window.onSeaClick;
  }

  return { stop, setPaused };
}
