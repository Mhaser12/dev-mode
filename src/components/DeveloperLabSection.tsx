import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Lock,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Unlock,
} from 'lucide-react';
import {
  buildLinearGradientCss,
  hexToHsl,
  hexToRgb,
  regeneratePalette,
  type GradientStop,
  type PaletteSwatch,
} from '../utils/colorTools';

interface DeveloperLabSectionProps {
  onInteract?: () => void;
}

type LabTab = 'color' | 'gradient' | 'animation' | 'responsive';

const INITIAL_PALETTE: PaletteSwatch[] = [
  { id: 'sw-1', hex: '#090909', locked: false },
  { id: 'sw-2', hex: '#F5F3EE', locked: false },
  { id: 'sw-3', hex: '#C6FF00', locked: true },
  { id: 'sw-4', hex: '#FF4D00', locked: false },
  { id: 'sw-5', hex: '#262626', locked: false },
];

const INITIAL_STOPS: GradientStop[] = [
  { id: 'st-1', color: '#C6FF00', position: 0 },
  { id: 'st-2', color: '#FF4D00', position: 55 },
  { id: 'st-3', color: '#090909', position: 100 },
];

type AnimPresetId = 'loading' | 'float' | 'rotate' | 'glitch' | 'pulse' | 'hover';

const ANIM_PRESETS: { id: AnimPresetId; label: string; css: string }[] = [
  {
    id: 'loading',
    label: 'Loading Bars',
    css: `@keyframes lab-bar {\n  0%, 100% { transform: scaleY(0.32); }\n  50% { transform: scaleY(1); }\n}\n.bar { animation: lab-bar 1s ease-in-out infinite; }`,
  },
  {
    id: 'float',
    label: 'Floating Block',
    css: `@keyframes lab-float {\n  0%, 100% { transform: translateY(0px); }\n  50% { transform: translateY(-14px); }\n}\n.floater { animation: lab-float 2.2s ease-in-out infinite; }`,
  },
  {
    id: 'rotate',
    label: 'Rotating Shape',
    css: `@keyframes lab-orbit {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n.spinner { animation: lab-orbit 3s linear infinite; }`,
  },
  {
    id: 'glitch',
    label: 'Glitch Effect',
    css: `@keyframes lab-glitch {\n  0%, 100% { text-shadow: 2px 0 #C6FF00, -2px 0 #FF4D00; }\n  40% { transform: translate(2px, -1px); text-shadow: 3px 0 #FF4D00, -3px 0 #C6FF00; }\n}\n.glitch { animation: lab-glitch 1.1s steps(2, end) infinite; }`,
  },
  {
    id: 'pulse',
    label: 'Pulse Core',
    css: `@keyframes lab-pulse {\n  0%, 100% { transform: scale(0.9); opacity: 0.7; }\n  50% { transform: scale(1.12); opacity: 1; }\n}\n.pulse { animation: lab-pulse 1.4s ease-in-out infinite; }`,
  },
  {
    id: 'hover',
    label: 'Hover Shift',
    css: `.kinetic-card {\n  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease;\n}\n.kinetic-card:hover {\n  transform: translate(-6px, -6px);\n  box-shadow: 8px 8px 0 #C6FF00;\n}`,
  },
];

const VIEWPORTS = [
  { id: 'mobile', label: 'Mobile', widthPx: 390, desc: '390px' },
  { id: 'tablet', label: 'Tablet', widthPx: 768, desc: '768px' },
  { id: 'laptop', label: 'Laptop', widthPx: 1024, desc: '1024px' },
  { id: 'desktop', label: 'Desktop', widthPx: 1280, desc: '1280px' },
] as const;

export function DeveloperLabSection({ onInteract }: DeveloperLabSectionProps) {
  const [tab, setTab] = useState<LabTab>('color');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // LAB 001 — Color Generator
  const [palette, setPalette] = useState<PaletteSwatch[]>(INITIAL_PALETTE);

  // LAB 002 — Gradient Lab
  const [angle, setAngle] = useState(135);
  const [stops, setStops] = useState<GradientStop[]>(INITIAL_STOPS);

  // LAB 003 — Animation Studio
  const [animPreset, setAnimPreset] = useState<AnimPresetId>('loading');
  const [animSpeed, setAnimSpeed] = useState(1);
  const [animPaused, setAnimPaused] = useState(false);

  // LAB 004 — Responsive Simulator
  const [viewportId, setViewportId] = useState<(typeof VIEWPORTS)[number]['id']>('tablet');

  const gradientCss = useMemo(() => buildLinearGradientCss(angle, stops), [angle, stops]);
  const activePreset = ANIM_PRESETS.find((p) => p.id === animPreset) ?? ANIM_PRESETS[0];
  const activeViewport = VIEWPORTS.find((v) => v.id === viewportId) ?? VIEWPORTS[1];

  const notifyCopy = async (key: string, text: string) => {
    onInteract?.();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleToggleLock = (id: string) => {
    onInteract?.();
    setPalette((prev) => prev.map((sw) => (sw.id === id ? { ...sw, locked: !sw.locked } : sw)));
  };

  const handleGenerate = (mode: 'random' | 'complementary') => {
    onInteract?.();
    setPalette((prev) => regeneratePalette(prev, mode));
  };

  const handleAddStop = () => {
    if (stops.length >= 6) return;
    onInteract?.();
    setStops((prev) => [
      ...prev,
      { id: `st-${Date.now()}`, color: '#F5F3EE', position: Math.min(100, prev.length * 20) },
    ]);
  };

  const handleRemoveStop = (id: string) => {
    if (stops.length <= 2) return;
    onInteract?.();
    setStops((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <section
      id="lab"
      className="tech-grid-bg border-b border-[#262626] bg-[#090909] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#262626] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6FF00]">
              04B. Experimental Workshop
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline mt-4 font-display text-[clamp(3rem,6.8vw,6rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3EE]"
              style={{ textWrap: 'balance' }}
            >
              THE LAB —
              <br />
              EXPERIMENTS IN PROGRESS.
            </motion.h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9D9B95]">
            Four working frontend mini-tools built directly in the browser. Lock colors, craft
            gradients, tune CSS motion, and preview responsive layouts.
          </p>
        </div>

        {/* Workspace Switcher */}
        <div
          role="tablist"
          aria-label="Developer Lab experiments"
          className="mt-8 flex flex-wrap gap-2"
        >
          {(
            [
              { id: 'color', label: 'LAB 001 · Color Generator' },
              { id: 'gradient', label: 'LAB 002 · Gradient Lab' },
              { id: 'animation', label: 'LAB 003 · Animation Studio' },
              { id: 'responsive', label: 'LAB 004 · Responsive Simulator' },
            ] as { id: LabTab; label: string }[]
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTab(item.id);
                  onInteract?.();
                }}
                className={`min-h-[42px] border px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#C6FF00] bg-[#C6FF00] font-bold text-[#090909]'
                    : 'border-[#262626] bg-[#111111] text-[#C8C6BE] hover:border-[#F5F3EE] hover:text-[#F5F3EE]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Active Tool Panel */}
        <div className="chaos-frame mt-6 border border-[#262626] bg-[#111111] p-5 md:p-8">
          {/* LAB 001 — COLOR GENERATOR */}
          {tab === 'color' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-4">
                <p className="font-mono text-xs text-[#9D9B95]">
                  Lock any swatch to preserve it, then generate random or complementary palettes.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleGenerate('random')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#C6FF00] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#090909] hover:bg-[#F5F3EE]"
                  >
                    <RefreshCw size={13} aria-hidden="true" />
                    Randomize
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGenerate('complementary')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#FF4D00] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#090909]"
                  >
                    Complementary
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      notifyCopy(
                        'palette-all',
                        palette.map((p) => p.hex).join(', '),
                      )
                    }
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#262626] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F5F3EE] hover:border-[#C6FF00]"
                  >
                    {copiedKey === 'palette-all' ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                    {copiedKey === 'palette-all' ? 'Copied Palette' : 'Copy Palette'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPalette(INITIAL_PALETTE)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#262626] px-3 py-2 font-mono text-[11px] uppercase text-[#929292] hover:text-[#F5F3EE]"
                    aria-label="Reset color palette"
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {palette.map((swatch) => {
                  const rgb = hexToRgb(swatch.hex);
                  const hsl = hexToHsl(swatch.hex);
                  return (
                    <div key={swatch.id} className="border border-[#262626] bg-[#090909]">
                      <div
                        className="relative h-32 w-full border-b border-[#262626]"
                        style={{ backgroundColor: swatch.hex }}
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleLock(swatch.id)}
                          aria-label={swatch.locked ? `Unlock ${swatch.hex}` : `Lock ${swatch.hex}`}
                          aria-pressed={swatch.locked}
                          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center border border-[#262626] bg-[#090909]/85 text-[#F5F3EE] hover:border-[#C6FF00] hover:text-[#C6FF00]"
                        >
                          {swatch.locked ? <Lock size={13} aria-hidden="true" /> : <Unlock size={13} aria-hidden="true" />}
                        </button>
                      </div>
                      <div className="space-y-1.5 p-3 font-mono text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#F5F3EE]">{swatch.hex}</span>
                          <button
                            type="button"
                            onClick={() => notifyCopy(swatch.id, swatch.hex)}
                            aria-label={`Copy ${swatch.hex}`}
                            className="text-[#929292] hover:text-[#C6FF00]"
                          >
                            {copiedKey === swatch.id ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                          </button>
                        </div>
                        <p className="text-[10px] text-[#929292] tabular-nums">
                          RGB {rgb.r}, {rgb.g}, {rgb.b}
                        </p>
                        <p className="text-[10px] text-[#929292] tabular-nums">
                          HSL {hsl.h}°, {hsl.s}%, {hsl.l}%
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* LAB 002 — GRADIENT LABORATORY */}
          {tab === 'gradient' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div
                  className="flex h-64 w-full items-end border border-[#262626] p-5"
                  style={{ backgroundImage: gradientCss }}
                >
                  <span className="bg-[#090909]/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F5F3EE]">
                    Live Preview · {angle}°
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3 border border-[#262626] bg-[#090909] p-3">
                  <code className="flex-1 overflow-x-auto font-mono text-[11px] text-[#C6FF00]">
                    background: {gradientCss};
                  </code>
                  <button
                    type="button"
                    onClick={() => notifyCopy('grad-css', `background: ${gradientCss};`)}
                    className="inline-flex shrink-0 items-center gap-1.5 border border-[#262626] px-3 py-1.5 font-mono text-[10px] uppercase text-[#F5F3EE] hover:border-[#C6FF00]"
                  >
                    {copiedKey === 'grad-css' ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                    {copiedKey === 'grad-css' ? 'Copied' : 'Copy CSS'}
                  </button>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-6">
                <div>
                  <label
                    htmlFor="gradient-angle"
                    className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.1em] text-[#C8C6BE]"
                  >
                    <span>Angle</span>
                    <span className="tabular-nums text-[#C6FF00]">{angle}deg</span>
                  </label>
                  <input
                    id="gradient-angle"
                    type="range"
                    min={0}
                    max={360}
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    className="mt-2 w-full accent-[#C6FF00]"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#929292]">
                      Color Stops ({stops.length}/6)
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleAddStop}
                        disabled={stops.length >= 6}
                        className="inline-flex items-center gap-1 border border-[#262626] px-3 py-1.5 font-mono text-[10px] uppercase text-[#F5F3EE] hover:border-[#C6FF00] disabled:opacity-40"
                      >
                        <Plus size={12} aria-hidden="true" />
                        Add Stop
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAngle(135);
                          setStops(INITIAL_STOPS);
                        }}
                        aria-label="Reset gradient stops"
                        className="border border-[#262626] px-2.5 py-1.5 text-[#929292] hover:text-[#F5F3EE]"
                      >
                        <RotateCcw size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {stops.map((stop) => (
                    <div
                      key={stop.id}
                      className="flex flex-wrap items-center gap-3 border border-[#262626] bg-[#090909] p-3"
                    >
                      <input
                        type="color"
                        aria-label={`Color for stop at ${stop.position}%`}
                        value={stop.color}
                        onChange={(e) =>
                          setStops((prev) =>
                            prev.map((s) => (s.id === stop.id ? { ...s, color: e.target.value.toUpperCase() } : s)),
                          )
                        }
                        className="h-8 w-10 cursor-pointer border border-[#262626] bg-transparent"
                      />
                      <span className="w-16 font-mono text-[11px] text-[#F5F3EE]">{stop.color}</span>
                      <input
                        type="range"
                        aria-label={`Position for ${stop.color}`}
                        min={0}
                        max={100}
                        value={stop.position}
                        onChange={(e) =>
                          setStops((prev) =>
                            prev.map((s) => (s.id === stop.id ? { ...s, position: Number(e.target.value) } : s)),
                          )
                        }
                        className="min-w-[100px] flex-1 accent-[#FF4D00]"
                      />
                      <span className="w-10 text-right font-mono text-[11px] tabular-nums text-[#929292]">
                        {stop.position}%
                      </span>
                      <button
                        type="button"
                        disabled={stops.length <= 2}
                        aria-label={`Remove color stop ${stop.color}`}
                        onClick={() => handleRemoveStop(stop.id)}
                        className="text-[#929292] hover:text-[#FF4D00] disabled:opacity-30"
                      >
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* LAB 003 — ANIMATION STUDIO */}
          {tab === 'animation' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="flex flex-col gap-4 lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292]">
                  Select Experiment
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {ANIM_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={animPreset === preset.id}
                      onClick={() => {
                        setAnimPreset(preset.id);
                        onInteract?.();
                      }}
                      className={`border px-3 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${
                        animPreset === preset.id
                          ? 'border-[#C6FF00] bg-[#C6FF00] font-bold text-[#090909]'
                          : 'border-[#262626] bg-[#090909] text-[#E5E3DC] hover:border-[#F5F3EE]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className="mt-2 border-t border-[#262626] pt-4">
                  <label
                    htmlFor="anim-speed"
                    className="flex justify-between font-mono text-xs uppercase text-[#C8C6BE]"
                  >
                    <span>Speed Multiplier</span>
                    <span className="tabular-nums text-[#C6FF00]">{animSpeed.toFixed(1)}x</span>
                  </label>
                  <input
                    id="anim-speed"
                    type="range"
                    min={0.3}
                    max={3}
                    step={0.1}
                    value={animSpeed}
                    onChange={(e) => setAnimSpeed(Number(e.target.value))}
                    className="mt-2 w-full accent-[#C6FF00]"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setAnimPaused((p) => !p)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#C6FF00] px-4 py-2 font-mono text-[11px] uppercase text-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#090909]"
                  >
                    {animPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
                    {animPaused ? 'Resume' : 'Pause'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAnimSpeed(1);
                      setAnimPaused(false);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#262626] px-4 py-2 font-mono text-[11px] uppercase text-[#C8C6BE] hover:border-[#F5F3EE]"
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => notifyCopy('anim-css', activePreset.css)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#262626] px-4 py-2 font-mono text-[11px] uppercase text-[#F5F3EE] hover:border-[#C6FF00]"
                  >
                    {copiedKey === 'anim-css' ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                    {copiedKey === 'anim-css' ? 'Copied' : 'Copy CSS'}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:col-span-8">
                <div className="flex min-h-[240px] items-center justify-center border border-[#262626] bg-[#090909] p-8">
                  {animPreset === 'loading' && (
                    <div className="flex items-center gap-2.5">
                      {[0, 0.12, 0.24, 0.36].map((delay, i) => (
                        <span
                          key={i}
                          className="h-14 w-3.5"
                          style={{
                            backgroundColor: i === 2 ? '#FF4D00' : i === 1 ? '#F5F3EE' : '#C6FF00',
                            animation: `lab-bar ${(1 / animSpeed).toFixed(2)}s ease-in-out ${delay}s infinite`,
                            animationPlayState: animPaused ? 'paused' : 'running',
                          }}
                        />
                      ))}
                    </div>
                  )}
                  {animPreset === 'float' && (
                    <div
                      className="flex h-24 w-24 items-center justify-center border-2 border-[#C6FF00] bg-[#141414] font-mono text-xs font-bold text-[#C6FF00]"
                      style={{
                        animation: `lab-float ${(2.2 / animSpeed).toFixed(2)}s ease-in-out infinite`,
                        animationPlayState: animPaused ? 'paused' : 'running',
                      }}
                    >
                      FLOAT
                    </div>
                  )}
                  {animPreset === 'rotate' && (
                    <div
                      className="h-24 w-24 border-2 border-[#262626] border-r-[#C6FF00] border-t-[#FF4D00]"
                      style={{
                        animation: `lab-orbit ${(2.8 / animSpeed).toFixed(2)}s linear infinite`,
                        animationPlayState: animPaused ? 'paused' : 'running',
                      }}
                    />
                  )}
                  {animPreset === 'glitch' && (
                    <p
                      className="font-display text-6xl font-black uppercase text-[#F5F3EE]"
                      style={{
                        animation: `lab-glitch ${(1.1 / animSpeed).toFixed(2)}s steps(2, end) infinite`,
                        animationPlayState: animPaused ? 'paused' : 'running',
                      }}
                    >
                      DEV//MODE
                    </p>
                  )}
                  {animPreset === 'pulse' && (
                    <div
                      className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#FF4D00] bg-[#FF4D00]/20 font-mono text-xs font-bold text-[#F5F3EE]"
                      style={{
                        animation: `lab-pulse ${(1.4 / animSpeed).toFixed(2)}s ease-in-out infinite`,
                        animationPlayState: animPaused ? 'paused' : 'running',
                      }}
                    >
                      PULSE
                    </div>
                  )}
                  {animPreset === 'hover' && (
                    <div className="border border-[#262626] bg-[#141414] px-10 py-6 font-mono text-xs uppercase tracking-[0.12em] text-[#C6FF00] transition-all duration-200 hover:-translate-x-1.5 hover:-translate-y-1.5 hover:shadow-[8px_8px_0_0_#C6FF00]">
                      Hover Over Me
                    </div>
                  )}
                </div>

                <pre className="overflow-x-auto border border-[#262626] bg-[#090909] p-4 font-mono text-xs text-[#C8C6BE]">
                  <code>{activePreset.css}</code>
                </pre>
              </div>
            </div>
          )}

          {/* LAB 004 — RESPONSIVE SIMULATOR */}
          {tab === 'responsive' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-4">
                <div className="flex flex-wrap gap-2">
                  {VIEWPORTS.map((vp) => (
                    <button
                      key={vp.id}
                      type="button"
                      aria-pressed={viewportId === vp.id}
                      onClick={() => {
                        setViewportId(vp.id);
                        onInteract?.();
                      }}
                      className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                        viewportId === vp.id
                          ? 'border-[#C6FF00] bg-[#C6FF00] font-bold text-[#090909]'
                          : 'border-[#262626] bg-[#090909] text-[#C8C6BE] hover:border-[#F5F3EE]'
                      }`}
                    >
                      {vp.label} · {vp.desc}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs uppercase text-[#929292] tabular-nums">
                  Frame Width: {activeViewport.widthPx}px
                </span>
              </div>

              <div className="mt-6 flex justify-center overflow-x-auto bg-[#090909] p-4 md:p-8">
                <div
                  className="border border-[#C6FF00]/60 bg-[#121212] transition-all duration-300"
                  style={{ width: `${activeViewport.widthPx}px`, maxWidth: '100%' }}
                >
                  <div className="flex items-center justify-between border-b border-[#262626] px-4 py-3">
                    <span className="font-display text-xl font-black text-[#F5F3EE]">VANTA // DEMO</span>
                    <span className="font-mono text-[10px] text-[#C6FF00]">{activeViewport.label}</span>
                  </div>
                  <div className="p-5">
                    <p
                      className="font-display font-black uppercase leading-[0.9] text-[#F5F3EE]"
                      style={{ fontSize: viewportId === 'mobile' ? '2rem' : viewportId === 'tablet' ? '2.8rem' : '3.6rem' }}
                    >
                      RESPONSIVE <span className="text-[#C6FF00]">GRID TEST.</span>
                    </p>
                    <div
                      className="mt-5 grid gap-3"
                      style={{
                        gridTemplateColumns:
                          viewportId === 'mobile'
                            ? '1fr'
                            : viewportId === 'tablet'
                              ? 'repeat(2, 1fr)'
                              : 'repeat(3, 1fr)',
                      }}
                    >
                      {['Speed', 'Contrast', 'Clarity'].map((card) => (
                        <div key={card} className="border border-[#262626] bg-[#090909] p-4">
                          <p className="font-mono text-[10px] uppercase text-[#FF4D00]">Module</p>
                          <p className="mt-1 font-display text-2xl font-black uppercase text-[#F5F3EE]">
                            {card}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
