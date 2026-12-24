import test from 'node:test';
import assert from 'node:assert/strict';
import { filterCommands, wrapIndex, type CommandItem } from './commandPalette';

const SAMPLE: CommandItem[] = [
  { id: 'home', label: 'Go to Home', description: 'Top hero', group: 'Navigation', keywords: ['top'] },
  { id: 'chaos', label: 'Toggle Chaos Mode', description: 'Switch theme', group: 'Interactions', keywords: ['glitch'] },
  { id: 'vanta', label: 'Open VANTA ATHLETICS', description: 'Project 001', group: 'Projects', keywords: ['gym'] },
];

test('filterCommands matches label, keyword, and group case-insensitively', () => {
  assert.equal(filterCommands(SAMPLE, 'glitch').length, 1);
  assert.equal(filterCommands(SAMPLE, 'glitch')[0].id, 'chaos');
  assert.equal(filterCommands(SAMPLE, 'PROJECTS')[0].id, 'vanta');
  assert.equal(filterCommands(SAMPLE, '  ').length, 3);
});

test('wrapIndex cycles cleanly in both directions', () => {
  assert.equal(wrapIndex(0, -1, 3), 2);
  assert.equal(wrapIndex(2, 1, 3), 0);
  assert.equal(wrapIndex(0, 1, 0), -1);
});
