import { useState } from 'react';
import { ArrowRight, Check, Copy, Layers } from 'lucide-react';
import { STACK_OPTIONS } from '../data/portfolioData';
import { resolveStackBlueprint } from '../utils/stackBuilder';

export function StackBuilder() {
  const [frontend, setFrontend] = useState('react');
  const [backend, setBackend] = useState('node-express');
  const [database, setDatabase] = useState('mysql');
  const [copied, setCopied] = useState(false);

  const blueprint = resolveStackBlueprint({ frontend, backend, database });

  const frontendOpts = STACK_OPTIONS.filter((o) => o.layer === 'frontend');
  const backendOpts = STACK_OPTIONS.filter((o) => o.layer === 'backend');
  const dbOpts = STACK_OPTIONS.filter((o) => o.layer === 'database');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(blueprint.jsonPayload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="chaos-frame border border-[#262626] bg-[#121212] p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F3EE]">
          <Layers size={14} className="text-[#C6FF00]" aria-hidden="true" />
          <span>Interactive Stack Builder</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 border border-[#262626] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
        >
          {copied ? <Check size={12} className="text-[#C6FF00]" aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
          {copied ? 'Copied JSON' : 'Copy Blueprint'}
        </button>
      </div>

      {/* Selector Columns */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9B95]">
            01. Frontend Layer
          </p>
          <div className="space-y-2">
            {frontendOpts.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={frontend === opt.id}
                onClick={() => setFrontend(opt.id)}
                className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-colors ${
                  frontend === opt.id
                    ? 'border-[#C6FF00] bg-[#C6FF00] text-[#090909]'
                    : 'border-[#262626] bg-[#0B0B0B] text-[#E5E3DC] hover:border-[#F5F3EE]'
                }`}
              >
                <span className="font-mono text-xs font-bold">{opt.label}</span>
                <span className="font-mono text-[10px] opacity-75">{opt.tag}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9B95]">
            02. Backend Layer
          </p>
          <div className="space-y-2">
            {backendOpts.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={backend === opt.id}
                onClick={() => setBackend(opt.id)}
                className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-colors ${
                  backend === opt.id
                    ? 'border-[#FF4D00] bg-[#FF4D00] text-[#090909]'
                    : 'border-[#262626] bg-[#0B0B0B] text-[#E5E3DC] hover:border-[#F5F3EE]'
                }`}
              >
                <span className="font-mono text-xs font-bold">{opt.label}</span>
                <span className="font-mono text-[10px] opacity-75">{opt.tag}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9B95]">
            03. Database Layer
          </p>
          <div className="space-y-2">
            {dbOpts.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={database === opt.id}
                onClick={() => setDatabase(opt.id)}
                className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-colors ${
                  database === opt.id
                    ? 'border-[#F5F3EE] bg-[#F5F3EE] text-[#090909]'
                    : 'border-[#262626] bg-[#0B0B0B] text-[#E5E3DC] hover:border-[#F5F3EE]'
                }`}
              >
                <span className="font-mono text-xs font-bold">{opt.label}</span>
                <span className="font-mono text-[10px] opacity-75">{opt.tag}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Architecture Flow Composition */}
      <div className="mt-8 border border-[#262626] bg-[#090909] p-5 md:p-6">
        <div className="flex flex-col items-stretch justify-between gap-4 md:flex-row md:items-center">
          <div className="flex-1 border border-[#C6FF00] bg-[#121212] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C6FF00]">Client</p>
            <p className="mt-1 font-display text-2xl font-black uppercase text-[#F5F3EE]">
              {blueprint.frontend.label}
            </p>
            <p className="mt-1 text-[11px] text-[#9D9B95]">{blueprint.frontend.strength}</p>
          </div>

          <ArrowRight
            size={20}
            aria-hidden="true"
            className="mx-auto rotate-90 shrink-0 text-[#9D9B95] md:rotate-0"
          />

          <div className="flex-1 border border-[#FF4D00] bg-[#121212] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#FF4D00]">Server</p>
            <p className="mt-1 font-display text-2xl font-black uppercase text-[#F5F3EE]">
              {blueprint.backend.label}
            </p>
            <p className="mt-1 text-[11px] text-[#9D9B95]">{blueprint.backend.strength}</p>
          </div>

          <ArrowRight
            size={20}
            aria-hidden="true"
            className="mx-auto rotate-90 shrink-0 text-[#9D9B95] md:rotate-0"
          />

          <div className="flex-1 border border-[#F5F3EE] bg-[#121212] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F3EE]">Data</p>
            <p className="mt-1 font-display text-2xl font-black uppercase text-[#F5F3EE]">
              {blueprint.database.label}
            </p>
            <p className="mt-1 text-[11px] text-[#9D9B95]">{blueprint.database.strength}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-2 border-t border-[#1E1E1E] pt-4 md:flex-row md:items-center">
          <p className="font-display text-2xl font-black uppercase text-[#C6FF00]">
            {blueprint.architectureName}
          </p>
          <p className="max-w-lg text-xs text-[#C8C6BE] md:text-right">{blueprint.synergyNote}</p>
        </div>
      </div>
    </div>
  );
}
