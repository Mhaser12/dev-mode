import { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import type { DevMode } from '../data/portfolioData';
import {
  executeTerminalCommand,
  type TerminalEntry,
} from '../utils/terminalEngine';

interface TerminalSimulatorProps {
  mode: DevMode;
  onToggleMode: (next: DevMode) => void;
  onToggleMatrix?: () => void;
  onAchievement?: (id: string) => void;
}

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'whoami', 'matrix', 'chaos', 'clear'];

function getTimestamp(): string {
  return new Date().toTimeString().slice(0, 8);
}

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 'boot-1',
    kind: 'system',
    text: 'DEV//MODE interactive shell ready. Type "help" (or try "sudo devmode" / "matrix").',
    timestamp: '00:00:00',
  },
];

export function TerminalSimulator({
  mode,
  onToggleMode,
  onToggleMatrix,
  onAchievement,
}: TerminalSimulatorProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    onAchievement?.('terminal');
    const result = executeTerminalCommand(trimmed, mode);
    if (result.toggleMode) {
      onToggleMode(result.toggleMode);
    }
    if (result.toggleMatrix) {
      onToggleMatrix?.();
    }
    if (result.triggerAchievement) {
      onAchievement?.(result.triggerAchievement);
    }

    if (result.clear) {
      setEntries([
        {
          id: `clr-${Date.now()}`,
          kind: 'system',
          text: 'Terminal cleared. Type "help" to list commands.',
          timestamp: getTimestamp(),
        },
      ]);
      setInput('');
      setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
      setHistoryIdx(-1);
      return;
    }

    const stamp = getTimestamp();
    const nextBatch: TerminalEntry[] = [
      {
        id: `in-${Date.now()}-${Math.random()}`,
        kind: 'input',
        text: trimmed,
        timestamp: stamp,
      },
      ...result.entries.map((entry, idx) => ({
        ...entry,
        id: `out-${Date.now()}-${idx}-${Math.random()}`,
        timestamp: stamp,
      })),
    ];

    setEntries((prev) => [...prev, ...nextBatch]);
    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(history.length - 1, historyIdx + 1);
      if (nextIdx >= 0 && history[nextIdx]) {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      if (nextIdx >= 0) {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <div className="chaos-frame flex h-full flex-col border border-[#262626] bg-[#0B0B0B]">
      {/* Terminal Top Strip */}
      <div className="flex items-center justify-between border-b border-[#262626] bg-[#121212] px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F3EE]">
          <Terminal size={14} className="text-[#C6FF00]" aria-hidden="true" />
          <span>Terminal Simulator</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9D9B95]">
          {mode === 'chaos' ? 'CHAOS' : 'NORMAL'}
        </span>
      </div>

      {/* Output Stream */}
      <div
        ref={scrollRef}
        aria-live="polite"
        data-testid="terminal-output"
        className="min-h-[270px] max-h-[420px] flex-1 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-3">
            {entry.kind === 'input' ? (
              <p className="text-[#C6FF00]">
                <span className="mr-2 text-[#8E8C86]">&gt;</span>
                {entry.text}
              </p>
            ) : entry.kind === 'error' ? (
              <pre className="whitespace-pre-wrap font-mono text-[#FF4D00]">{entry.text}</pre>
            ) : entry.kind === 'system' ? (
              <pre className="whitespace-pre-wrap font-mono text-[#C6FF00]/90">{entry.text}</pre>
            ) : (
              <pre className="whitespace-pre-wrap font-mono text-[#E5E3DC]">{entry.text}</pre>
            )}
          </div>
        ))}
      </div>

      {/* Quick Command Bar */}
      <div className="flex flex-wrap gap-1.5 border-t border-[#1E1E1E] bg-[#0E0E0E] px-4 py-2.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="border border-[#262626] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#C8C6BE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Prompt Input */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[#262626] bg-[#121212] px-4 py-3">
        <label htmlFor="terminal-cmd-input" className="sr-only">
          Terminal command input
        </label>
        <span aria-hidden="true" className="font-mono text-xs font-bold text-[#C6FF00]">
          $
        </span>
        <input
          id="terminal-cmd-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='type a command (e.g. "skills")'
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent font-mono text-xs text-[#F5F3EE] placeholder:text-[#66645E] focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 bg-[#C6FF00] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#090909] transition-colors hover:bg-[#F5F3EE]"
        >
          Run
        </button>
      </form>
    </div>
  );
}
