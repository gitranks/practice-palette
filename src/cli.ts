#!/usr/bin/env node
import pkg from '../package.json' with { type: 'json' };
import { ColorError, contrast, parseHex, type Rgb } from './color.ts';
import { hexOf, nearest } from './palette.ts';
import { themeNames, THEMES } from './themes.ts';

const HELP = `Usage: palette <command>

  show <name>          the color of a name, such as blue-8
  nearest <color>      the name whose color is the closest to this one
  contrast <a> <b>     the contrast of two colors, from 1 to 21
  themes               the names of the themes
  theme <name>         the colors of a theme

A color is a name of the palette, or a hex color such as #1f6feb.`;

export type Answer = { code: number; out: string };

/** A color given by its name or in hex. */
const colorOf = (text: string): Rgb => parseHex(hexOf(text) ?? text);

function show([name]: string[]): Answer {
  const hex = hexOf(name);
  return { code: 0, out: hex ? `${name} ${hex}` : `There is no color "${name}"` };
}

function theme([name]: string[]): Answer {
  if (!Object.hasOwn(THEMES, name)) return { code: 2, out: `There is no theme "${name}"` };
  const lines = Object.entries(THEMES[name]).map(([part, color]) => `${part.padEnd(10)}  ${color}  ${hexOf(color)}`);
  return { code: 0, out: lines.join('\n') };
}

/** Each command: how many words it takes, and what it answers. */
const COMMANDS: Record<string, { takes: number; run: (words: string[]) => Answer }> = {
  show: { takes: 1, run: show },
  nearest: { takes: 1, run: ([color]) => ({ code: 0, out: nearest(colorOf(color)) }) },
  contrast: { takes: 2, run: ([a, b]) => ({ code: 0, out: contrast(colorOf(a), colorOf(b)).toFixed(2) }) },
  themes: { takes: 0, run: () => ({ code: 0, out: themeNames().join('\n') }) },
  theme: { takes: 1, run: theme },
};

/** Runs the command. Answers what to print and the exit code: 0, or 2 when something is wrong. */
export function run([name = '--help', ...words]: string[]): Answer {
  if (name === '--help') return { code: 0, out: HELP };
  if (name === '--version') return { code: 0, out: `palette ${pkg.version}` };
  if (!Object.hasOwn(COMMANDS, name)) return { code: 2, out: `There is no command "${name}".\n\n${HELP}` };
  const command = COMMANDS[name];
  if (words.length !== command.takes) return { code: 2, out: `"${name}" takes ${command.takes} words.\n\n${HELP}` };
  try {
    return command.run(words);
  } catch (error) {
    if (error instanceof ColorError) return { code: 2, out: error.message };
    throw error;
  }
}

if (import.meta.main) {
  const { code, out } = run(process.argv.slice(2));
  if (code === 0) console.log(out);
  else console.error(out);
  process.exitCode = code;
}
