export type CommandGroup = 'Navigation' | 'Projects' | 'Interactions' | 'External';

export interface CommandItem {
  id: string;
  label: string;
  description: string;
  group: CommandGroup;
  keywords: string[];
  shortcut?: string;
}

export function filterCommands(commands: CommandItem[], query: string): CommandItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return commands;

  return commands.filter((cmd) => {
    const haystack = [cmd.label, cmd.description, cmd.group, ...cmd.keywords]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return -1;
  return (current + delta + length) % length;
}
