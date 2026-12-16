export type SeaTone = {
  c: [string, string, string, string];
  ray: number;
  rc: [number, number, number];
  night: number;
  ta: number;
  vb: number;
  warm: number;
};

export type ClickOutcome = "splash" | "fish" | "come" | "baby";

type SeaKey = {
  h: number;
  c: [string, string, string, string];
  ray: number;
  rc: [number, number, number];
  night: number;
  ta: number;
  vb: number;
  warm: number;
};

const NIGHT: Omit<SeaKey, "h"> = {
  c: ["#0A1E36", "#06152A", "#030C1A", "#01050B"],
  ray: 0.018,
  rc: [160, 190, 255],
  night: 1,
  ta: 0.62,
  vb: 0.42,
  warm: 0,
};

const DAY: Omit<SeaKey, "h"> = {
  c: ["#2B87B5", "#155E8C", "#0A3A62", "#03182C"],
  ray: 0.09,
  rc: [190, 235, 255],
  night: 0,
  ta: 0.1,
  vb: 1,
  warm: 0,
};

const KEYS: SeaKey[] = [
  { h: 0, ...NIGHT },
  { h: 5, ...NIGHT },
  {
    h: 6.5,
    c: ["#C7A98F", "#5F8C98", "#1A4A66", "#04192C"],
    ray: 0.08,
    rc: [255, 205, 165],
    night: 0.2,
    ta: 0.5,
    vb: 0.95,
    warm: 0.55,
  },
  { h: 9, ...DAY },
  { h: 16, ...DAY },
  {
    h: 18.5,
    c: ["#C2735A", "#6A4E6E", "#1E2A4E", "#050C1C"],
    ray: 0.075,
    rc: [255, 160, 110],
    night: 0.3,
    ta: 0.5,
    vb: 0.85,
    warm: 0.7,
  },
  { h: 20, ...NIGHT },
  { h: 24, ...NIGHT },
];

function hexToRgb(s: string): [number, number, number] {
  return [
    parseInt(s.slice(1, 3), 16),
    parseInt(s.slice(3, 5), 16),
    parseInt(s.slice(5, 7), 16),
  ];
}

function mix(a: number[], b: number[], k: number): [number, number, number] {
  return [
    Math.round(a[0] + (b[0] - a[0]) * k),
    Math.round(a[1] + (b[1] - a[1]) * k),
    Math.round(a[2] + (b[2] - a[2]) * k),
  ];
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export function seaAt(hour: number): SeaTone {
  const h = Math.min(24, Math.max(0, hour));
  let i = 0;
  while (i < KEYS.length - 2 && KEYS[i + 1].h <= h) i++;
  const A = KEYS[i];
  const B = KEYS[i + 1];
  const k = Math.min(1, Math.max(0, (h - A.h) / (B.h - A.h)));
  const color = (j: number) => `rgb(${mix(hexToRgb(A.c[j]), hexToRgb(B.c[j]), k).join(",")})`;
  return {
    c: [color(0), color(1), color(2), color(3)],
    ray: lerp(A.ray, B.ray, k),
    rc: mix(A.rc, B.rc, k),
    night: lerp(A.night, B.night, k),
    ta: lerp(A.ta, B.ta, k),
    vb: lerp(A.vb, B.vb, k),
    warm: lerp(A.warm, B.warm, k),
  };
}

export function pickClickOutcome(roll: number): ClickOutcome {
  if (roll < 0.6) return "splash";
  if (roll < 0.8) return "fish";
  if (roll < 0.99) return "come";
  return "baby";
}
