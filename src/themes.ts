import type { ColorName } from './names.ts';

/** A theme: what each part of a page is colored with. */
export type Theme = Record<'background' | 'text' | 'accent', ColorName>;

export const THEMES: Record<string, Theme> = {
  paper: { background: 'sand-1', text: 'stone-12', accent: 'coral-8' },
  harbor: { background: 'slate-1', text: 'slate-12', accent: 'blue-8' },
  night: { background: 'slate-12', text: 'slate-2', accent: 'sky-5' },
  forest: { background: 'moss-1', text: 'moss-12', accent: 'green-9' },
  candy: { background: 'pink-1', text: 'purple-12', accent: 'orchid-8' },
};

/** The names of the themes in alphabetical order. */
export const themeNames = (): string[] => Object.keys(THEMES).sort();
