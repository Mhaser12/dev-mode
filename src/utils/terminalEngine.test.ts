import test from 'node:test';
import assert from 'node:assert/strict';
import { executeTerminalCommand } from './terminalEngine';

test('help command returns available command catalog', () => {
  const result = executeTerminalCommand('help', 'normal');
  assert.equal(result.entries.length, 1);
  assert.match(result.entries[0].text, /about/);
  assert.match(result.entries[0].text, /skills/);
  assert.match(result.entries[0].text, /projects/);
});

test('mode commands trigger toggleMode correctly', () => {
  const toChaos = executeTerminalCommand('chaos', 'normal');
  assert.equal(toChaos.toggleMode, 'chaos');

  const toNormal = executeTerminalCommand('mode normal', 'chaos');
  assert.equal(toNormal.toggleMode, 'normal');
});

test('clear command sets clear flag', () => {
  const result = executeTerminalCommand('clear', 'normal');
  assert.equal(result.clear, true);
  assert.equal(result.entries.length, 0);
});

test('unknown command returns error entry', () => {
  const result = executeTerminalCommand('foobar123', 'normal');
  assert.equal(result.entries[0].kind, 'error');
  assert.match(result.entries[0].text, /Command not found/);
});

test('sudo devmode and matrix easter eggs return expected flags', () => {
  const sudoRes = executeTerminalCommand('sudo devmode', 'normal');
  assert.equal(sudoRes.triggerAchievement, 'sudo');
  assert.match(sudoRes.entries[0].text, /ROOT ACCESS/);

  const matrixRes = executeTerminalCommand('matrix', 'normal');
  assert.equal(matrixRes.toggleMatrix, true);
  assert.equal(matrixRes.triggerAchievement, 'matrix');
});
