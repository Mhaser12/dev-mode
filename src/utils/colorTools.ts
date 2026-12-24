export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export interface PaletteSwatch {
  id: string;
  hex: string;
  locked: boolean;
}

export interface GradientStop {
  id: string;
  color: string;
  position: number;
}

export function normalizeHex(input: string): string {
  const cleaned = input.trim().replace(/^#/, '').toUpperCase();
  if (/^[0-9A-F]{3}$/.test(cleaned)) {
    return `#${cleaned[0]}${cleaned[0]}${cleaned[1]}${cleaned[1]}${cleaned[2]}${cleaned[2]}`;
  }
  if (/^[0-9A-F]{6}$/.test(cleaned)) {
    return `#${cleaned}`;
  }
  return '#C6FF00';
}

export function hexToRgb(hex: string): RgbColor {
  const norm = normalizeHex(hex).slice(1);
  return {
    r: parseInt(norm.slice(0, 2), 16),
    g: parseInt(norm.slice(2, 4), 16),
    b: parseInt(norm.slice(4, 6), 16),
  };
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${[clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

export function hexToHsl(hex: string): HslColor {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h *= 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToHex({ h, s, l }: HslColor): string {
  const hn = ((h % 360) + 360) % 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;
  let rp = 0;
  let gp = 0;
  let bp = 0;

  if (hn < 60) {
    rp = c; gp = x;
  } else if (hn < 120) {
    rp = x; gp = c;
  } else if (hn < 180) {
    gp = c; bp = x;
  } else if (hn < 240) {
    gp = x; bp = c;
  } else if (hn < 300) {
    rp = x; bp = c;
  } else {
    rp = c; bp = x;
  }

  return rgbToHex({ r: (rp + m) * 255, g: (gp + m) * 255, b: (bp + m) * 255 });
}

export function getComplementaryHex(hex: string): string {
  const hsl = hexToHsl(hex);
  return hslToHex({ h: (hsl.h + 180) % 360, s: hsl.s, l: hsl.l });
}

export function randomHex(seedFn: () => number = Math.random): string {
  const n = Math.floor(seedFn() * 0xffffff);
  return `#${n.toString(16).padStart(6, '0').toUpperCase()}`;
}

export function regeneratePalette(
  current: PaletteSwatch[],
  mode: 'random' | 'complementary' = 'random',
  seedFn: () => number = Math.random,
): PaletteSwatch[] {
  const baseHex = current.find((s) => s.locked)?.hex ?? randomHex(seedFn);
  const baseHsl = hexToHsl(baseHex);

  return current.map((swatch, idx) => {
    if (swatch.locked) return swatch;
    if (mode === 'complementary') {
      const offset = idx % 2 === 0 ? 0 : 180;
      const lightShift = ((idx - 2) * 10);
      return {
        ...swatch,
        hex: hslToHex({
          h: (baseHsl.h + offset + idx * 8) % 360,
          s: Math.min(100, Math.max(40, baseHsl.s || 80)),
          l: Math.min(82, Math.max(18, baseHsl.l + lightShift)),
        }),
      };
    }
    return { ...swatch, hex: randomHex(seedFn) };
  });
}

export function buildLinearGradientCss(angle: number, stops: GradientStop[]): string {
  const sorted = [...stops].sort((a, b) => a.position - b.position);
  const stopStr = sorted.map((s) => `${normalizeHex(s.color)} ${s.position}%`).join(', ');
  return `linear-gradient(${Math.round(angle)}deg, ${stopStr})`;
}
