import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ColorError, contrast, distance, luminance, parseHex } from '../src/color.ts';

describe('parseHex', () => {
  it('reads the three parts, in any case', () => {
    assert.deepEqual(parseHex('#1f6feb'), [31, 111, 235]);
    assert.deepEqual(parseHex('#FFFFFF'), [255, 255, 255]);
  });

  it('refuses what is no color', () => {
    for (const text of ['', '1f6feb', '#1f6fe', '#1f6febff', '#gggggg']) {
      assert.throws(() => parseHex(text), ColorError, text);
    }
  });
});

it('luminance goes from 0 for black to 1 for white', () => {
  assert.equal(luminance([0, 0, 0]), 0);
  assert.equal(luminance([255, 255, 255]), 1);
  assert.ok(luminance([0, 255, 0]) > luminance([255, 0, 0]));
});

describe('contrast', () => {
  const white = parseHex('#ffffff');
  const gray = parseHex('#767676');

  it('is 21 for black on white and 1 for a color on itself', () => {
    assert.equal(contrast([0, 0, 0], white), 21);
    assert.equal(contrast(gray, gray), 1);
  });

  it('gives the same ratio for #767676 and white in either order', () => {
    assert.equal(contrast(gray, white).toFixed(2), '4.54');
    assert.equal(contrast(white, gray), contrast(gray, white));
  });
});

it('distance is 0 for the same color and counts green most', () => {
  assert.equal(distance([1, 2, 3], [1, 2, 3]), 0);
  assert.ok(distance([0, 0, 0], [0, 10, 0]) > distance([0, 0, 0], [0, 0, 10]));
});
