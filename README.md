# practice-palette

**This is a practice project of [GitRanks](https://gitranks.com). It is used to try GitRanks Contribute, and its
issues are real but small** (one or two say that they are large). Most pull requests are closed after two days so that
the next person can work on the same issue.

A palette of 300 named colors, 25 families in 12 shades, with small tools to look a color up, find the closest one and
measure the contrast of two.

```
$ node src/cli.ts show blue-8
blue-8 #2760b4
$ node src/cli.ts nearest '#1f6feb'
blue-7
$ node src/cli.ts contrast blue-12 '#ffffff'
16.33
```

## Use

It needs Node.js 22.18 or newer, which runs TypeScript as it is, and has no dependencies. It is not on npm: clone it.

| Command | What it prints |
| --- | --- |
| `show <name>` | The color of a name |
| `nearest <color>` | The name whose color is the closest |
| `contrast <a> <b>` | The contrast of two colors, from 1 to 21, as WCAG 2 defines it |
| `themes` | The names of the themes |
| `theme <name>` | The colors of a theme |

A color is a name of the palette or a hex color, `#rgb` or `#rrggbb`. The exit code is 0, or 2 when something is wrong.

From code:

```ts
import { families, hexOf, nearest, parseHex, shades } from './src/index.ts';

hexOf('blue-8'); // '#2760b4', or null for a name that is not there
nearest(parseHex('#1f6feb')); // 'blue-7'
families(); // ['rose', 'red', 'coral', …], the names of the 25 families in the order of the table
shades('blue'); // ['blue-1', …, 'blue-12'], the 12 names of a family from the lightest to the darkest
shades('nosuch'); // [], an empty list and not an error, for a family that is not there
```

The colors are in `src/names.ts`, from `blue-1`, the lightest blue, to `blue-12`, the darkest.

## Work on it

`npm test` runs the tests and needs no install. `npm ci && npm run typecheck` checks the types.
See [CONTRIBUTING.md](CONTRIBUTING.md) before you open a pull request.

## License

MIT
