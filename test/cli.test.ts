import assert from 'node:assert/strict';
import { it } from 'node:test';

import { run } from '../src/cli.ts';
import { hexOf } from '../src/palette.ts';

it('shows a color by its name', () => {
  assert.deepEqual(run(['show', 'blue-8']), { code: 0, out: `blue-8 ${hexOf('blue-8')}` });
});

it('names the closest color', () => {
  assert.deepEqual(run(['nearest', hexOf('teal-6') ?? '']), { code: 0, out: 'teal-6' });
});

it('prints contrast to two decimal places for hex colors and palette names', () => {
  assert.deepEqual(run(['contrast', '#000000', '#ffffff']), { code: 0, out: '21.00' });
  assert.deepEqual(run(['contrast', '#767676', '#ffffff']), { code: 0, out: '4.54' });
  assert.deepEqual(run(['contrast', 'blue-8', 'teal-6']),
    run(['contrast', hexOf('blue-8') ?? '', hexOf('teal-6') ?? '']));
});

it('shows a theme, and says when there is none', () => {
  assert.match(run(['theme', 'harbor']).out, /^accent {6}blue-8 {2}#/m);
  assert.deepEqual(run(['theme', 'nosuch']), { code: 2, out: 'There is no theme "nosuch"' });
});

it('ends with 2 for a wrong command, a wrong count of words and a text that is no color', () => {
  assert.equal(run(['paint']).code, 2);
  assert.equal(run(['nearest']).code, 2);
  assert.deepEqual(run(['nearest', 'bluish']), { code: 2, out: '"bluish" is not a color such as #1f6feb' });
});

it('shows the help when nothing is asked', () => {
  assert.match(run([]).out, /^Usage: palette/);
});
