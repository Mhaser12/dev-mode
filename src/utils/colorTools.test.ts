import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLinearGradientCss,
  getComplementaryHex,
  hexToHsl,
  hexToRgb,
  regeneratePalette,
} from './colorTools';

test('hexToRgb converts brand electric lime accurately', () => {
  assert.deepEqual(hexToRgb('#C6FF00'), { r: 198, g: 255, b: 0 });
});

test('hexToHsl produces expected hue for pure red', () => {
  assert.deepEqual(hexToHsl('#FF0000'), { h: 0, s: 100, l: 50 });
});

test('getComplementaryHex rotates hue by 180 degrees', () => {
  assert.equal(getComplementaryHex('#FF0000'), '#00FFFF');
});

test('regeneratePalette preserves locked swatches', () => {
  const initial = [
    { id: '1', hex: '#C6FF00', locked: true },
    { id: '2', hex: '#111111', locked: false },
  ];
  const next = regeneratePalette(initial, 'random', () => 0.5);
  assert.equal(next[0].hex, '#C6FF00');
  assert.notEqual(next[1].hex, '#111111');
});

test('buildLinearGradientCss sorts stops by position', () => {
  const css = buildLinearGradientCss(135, [
    { id: 'b', color: '#FF4D00', position: 100 },
    { id: 'a', color: '#C6FF00', position: 0 },
  ]);
  assert.equal(css, 'linear-gradient(135deg, #C6FF00 0%, #FF4D00 100%)');
});
