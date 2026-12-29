import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ColorError, distance, luminance, parseHex } from '../src/color.ts';

describe('parseHex', () => {
  it('reads the three parts, in any case', () => {
    assert.deepEqual(parseHex('#1f6feb'), [31, 111, 235]);
    assert.deepEqual(parseHex('#FFFFFF'), [255, 255, 255]);
  });

  it('reads three-digit colors like their six-digit equivalents', () => {
    assert.deepEqual(parseHex('#abc'), [170, 187, 204]);
    assert.deepEqual(parseHex('#AbC'), parseHex('#aAbBcC'));
  });

  it('refuses what is no color', () => {
    for (const text of ['', 'abc', '1f6feb', '#ab', '#1f6fe', '#abcd', '#1f6febff', '#gggggg']) {
      assert.throws(() => parseHex(text), ColorError, text);
    }
  });
});

it('luminance goes from 0 for black to 1 for white', () => {
  assert.equal(luminance([0, 0, 0]), 0);
  assert.equal(luminance([255, 255, 255]), 1);
  assert.ok(luminance([0, 255, 0]) > luminance([255, 0, 0]));
});

it('distance is 0 for the same color and counts green most', () => {
  assert.equal(distance([1, 2, 3], [1, 2, 3]), 0);
  assert.ok(distance([0, 0, 0], [0, 10, 0]) > distance([0, 0, 0], [0, 0, 10]));
});
