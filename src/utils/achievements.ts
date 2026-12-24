export const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
] as const;

export function advanceKonamiBuffer(buffer: string[], key: string): { nextBuffer: string[]; matched: boolean } {
  const normalized = key.length === 1 ? key.toLowerCase() : key;
  const next = [...buffer, normalized].slice(-KONAMI_SEQUENCE.length);
  const matched =
    next.length === KONAMI_SEQUENCE.length &&
    KONAMI_SEQUENCE.every((expected, idx) => next[idx] === expected);
  return { nextBuffer: matched ? [] : next, matched };
}

export function unlockAchievementId(current: string[], id: string): { next: string[]; newlyUnlocked: boolean } {
  if (current.includes(id)) {
    return { next: current, newlyUnlocked: false };
  }
  return { next: [...current, id], newlyUnlocked: true };
}
