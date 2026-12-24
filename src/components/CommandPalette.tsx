import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CornerDownLeft, Search, X } from 'lucide-react';
import { filterCommands, wrapIndex, type CommandItem } from '../utils/commandPalette';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: CommandItem[];
  onExecute: (commandId: string) => void;
}

export function CommandPalette({ open, onClose, commands, onExecute }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => filterCommands(commands, query), [commands, query]);

  useEffect(() => {
    if (open) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setActiveIndex(0);
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
        lastFocusedRef.current?.focus?.();
      };
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => wrapIndex(prev, 1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => wrapIndex(prev, -1, filtered.length));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        onExecute(filtered[activeIndex].id);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose, onExecute]);

  const groups = useMemo(() => {
    const map = new Map<string, { item: CommandItem; flatIdx: number }[]>();
    filtered.forEach((item, flatIdx) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, flatIdx });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Global Command Center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-start justify-center bg-[#090909]/85 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl border border-[#262626] bg-[#111111]/95 shadow-[8px_8px_0_0_rgba(198,255,0,0.22)]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-[#262626] px-4 py-3.5">
              <Search size={16} className="shrink-0 text-[#C6FF00]" aria-hidden="true" />
              <label htmlFor="command-palette-search" className="sr-only">
                Search commands
              </label>
              <input
                ref={inputRef}
                id="command-palette-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, lab tools, or actions..."
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent font-mono text-sm text-[#F5F3EE] placeholder:text-[#787670] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command center"
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#262626] text-[#9D9B95] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </div>

            {/* Filtered Command List */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center font-mono text-xs uppercase tracking-[0.12em] text-[#929292]">
                  No commands match &ldquo;{query}&rdquo;
                </p>
              ) : (
                groups.map(([groupName, entries]) => (
                  <div key={groupName} className="mb-3 last:mb-0">
                    <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#929292]">
                      {groupName}
                    </p>
                    <div className="space-y-0.5">
                      {entries.map(({ item, flatIdx }) => {
                        const isSelected = flatIdx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIdx)}
                            onClick={() => {
                              onExecute(item.id);
                              onClose();
                            }}
                            className={`flex w-full items-center justify-between gap-4 px-3 py-2.5 text-left transition-colors ${
                              isSelected
                                ? 'bg-[#C6FF00] text-[#090909]'
                                : 'text-[#F5F3EE] hover:bg-[#191919]'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="truncate font-mono text-xs font-bold uppercase tracking-[0.06em]">
                                {item.label}
                              </p>
                              <p
                                className={`truncate text-[11px] ${
                                  isSelected ? 'text-[#090909]/75' : 'text-[#929292]'
                                }`}
                              >
                                {item.description}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {item.shortcut && (
                                <span
                                  className={`font-mono text-[10px] uppercase ${
                                    isSelected ? 'text-[#090909]/75' : 'text-[#787670]'
                                  }`}
                                >
                                  {item.shortcut}
                                </span>
                              )}
                              {item.group === 'External' ? (
                                <ArrowUpRight size={13} aria-hidden="true" />
                              ) : (
                                isSelected && <CornerDownLeft size={13} aria-hidden="true" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Keyboard Hints Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] bg-[#0B0B0B] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#929292]">
              <span>Arrows navigate · Enter execute · Esc close</span>
              <span className="text-[#C6FF00]">DEV//MODE Command Center</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
