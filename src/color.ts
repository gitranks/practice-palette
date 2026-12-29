/** A color as its three parts, each from 0 to 255. */
export type Rgb = readonly [red: number, green: number, blue: number];

/** The text is no color. */
export class ColorError extends Error {
  override readonly name = 'ColorError';
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Reads a color written as `#rgb` or `#rrggbb`, in any case. */
export function parseHex(text: string): Rgb {
  if (!HEX.test(text)) throw new ColorError(`"${text}" is not a color such as #1f6feb`);
  const normalized = text.length === 4
    ? `#${[...text.slice(1)].map((digit) => digit.repeat(2)).join('')}`
    : text;
  const normalizedPart = (at: number) => Number.parseInt(normalized.slice(at, at + 2), 16);
  return [normalizedPart(1), normalizedPart(3), normalizedPart(5)];
}

/** How bright a color looks, from 0 (black) to 1 (white), as WCAG 2 defines it. */
export function luminance(color: Rgb): number {
  const [red, green, blue] = color.map((part) => {
    const share = part / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** The contrast of two colors, from 1 (the same brightness) to 21 (black on white), as WCAG 2 defines it. */
export function contrast(a: Rgb, b: Rgb): number {
  const [dark, light] = [luminance(a), luminance(b)].sort((one, other) => one - other);
  return (light + 0.05) / (dark + 0.05);
}

/** How far apart two colors are. Green counts most and blue least, close to how an eye sees it. */
export function distance(a: Rgb, b: Rgb): number {
  const [red, green, blue] = a.map((part, at) => (part - b[at]) ** 2);
  return Math.sqrt(3 * red + 4 * green + 2 * blue);
}
