import fs from 'fs';
import path from 'path';
import { darkColors, lightColors } from '../theme';

/**
 * Design-system Stage 1: every colour, type, radius, border, spacing, size, shadow and
 * motion value in UI code comes from src/theme. This is the verify grep from the task as
 * a test, so a raw value in a screen fails here instead of waiting for a manual check.
 */
const SRC = path.join(__dirname, '..');

const RAW_VALUE = new RegExp(
  [
    '#[0-9A-Fa-f]{3,8}\\b',
    'rgba?\\(',
    "(fontSize|lineHeight|fontWeight|letterSpacing|borderRadius|borderWidth|border(Top|Bottom)Width|shadowOpacity|shadowRadius|elevation|duration):\\s*['0-9-]",
    '(padding|margin|gap)[A-Za-z]*:\\s*-?[1-9]',
    '^\\s*(width|height|minHeight|top|bottom|left|right):\\s*[1-9]',
  ].join('|')
);

/**
 * Follow-up (14 Dec 2026): values the task's grep does not see. An icon size passed by a
 * screen or a component, a dimming step, a press spring and a timing constant are tokens
 * too. `activeOpacity={1}` (no dimming) is not matched; an icon's own default `size` and
 * `strokeWidth` props in `components/icons` are its geometry and stay.
 */
const RAW_PROP = new RegExp(
  [
    '\\b(size|strokeWidth)=\\{[0-9]',
    'activeOpacity=\\{0?\\.[0-9]',
    '\\bopacity:[^,}]*\\b0?\\.[0-9]',
    '\\b(speed|bounciness):\\s*[0-9]',
    '_MS\\s*=\\s*[0-9]',
    // Animation keyframes and gesture feel: a fractional start or target value (0 and 1
    // are fine), a default duration prop, a swipe friction, a share of the screen width,
    // a wave offset or hop constant.
    'Animated\\.Value\\(-?[0-9]*\\.[0-9]',
    'toValue:\\s*-?[0-9]*\\.[0-9]',
    '[a-zA-Z]*Duration\\s*=\\s*[0-9]',
    '\\bfriction[=:]\\s*\\{?[0-9]',
    '(^|[^.\\w])width\\s*\\*\\s*[0-9]',
    '^const [A-Z0-9_]*(OFFSET|HOP)[A-Z0-9_]*\\b.*=.*[0-9]',
  ].join('|')
);

/** The Stage 1 exceptions (STATUS.md): a file and the text its line must contain. */
const ALLOWED: [file: string, text: string][] = [
  // Switches the native stack header shadow off.
  ['navigation/StackNavigator.tsx', 'elevation: 0,'],
  ['navigation/StackNavigator.tsx', 'shadowOpacity: 0,'],
  // The share card is a print asset: it scales the metrics of theme/shareCard.ts.
  ['components/ShareCard.tsx', 'fontSize: s(M.tags.fontSize)'],
];

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // The theme is where the values live; tests may spell values out to pin them.
      if (entry.name === '__tests__' || full === path.join(SRC, 'theme')) return [];
      return sourceFiles(full);
    }
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

describe('no raw design values outside src/theme', () => {
  const files = sourceFiles(SRC);

  it('scans the UI code', () => {
    expect(files.length).toBeGreaterThan(50);
    expect(files.some(f => f.endsWith(path.join('screens', 'RandomScreen.tsx')))).toBe(true);
  });

  it('finds no hex, rgba, type, radius, border, shadow, duration, spacing or size literal', () => {
    const found: string[] = [];
    for (const file of files) {
      const rel = path.relative(SRC, file).split(path.sep).join('/');
      fs.readFileSync(file, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          if (!RAW_VALUE.test(line)) return;
          if (ALLOWED.some(([f, text]) => f === rel && line.includes(text))) return;
          found.push(`${rel}:${i + 1}: ${line.trim()}`);
        });
    }
    expect(found).toEqual([]);
  });

  it('passes no raw icon size, dimming step, press spring, timing constant or animation keyframe', () => {
    const found: string[] = [];
    for (const file of files) {
      const rel = path.relative(SRC, file).split(path.sep).join('/');
      // An icon file draws its own glyph: sizes and stroke widths there are its geometry.
      if (rel.startsWith('components/icons/')) continue;
      fs.readFileSync(file, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          if (RAW_PROP.test(line)) found.push(`${rel}:${i + 1}: ${line.trim()}`);
        });
    }
    expect(found).toEqual([]);
  });

  it('every exception still exists (remove it from the list when its line goes)', () => {
    for (const [file, text] of ALLOWED) {
      expect(fs.readFileSync(path.join(SRC, file), 'utf8')).toContain(text);
    }
  });

  it('UI code imports tokens through src/theme, not from a file inside it', () => {
    const deep = files.filter(file =>
      /from '(\.\.\/)+theme\/(colors|spacing|typography|motion)'/.test(fs.readFileSync(file, 'utf8'))
    );
    expect(deep.map(f => path.relative(SRC, f))).toEqual([]);
  });

  it('the 1.1 names that duplicated handoff names are gone', () => {
    for (const palette of [lightColors, darkColors]) {
      expect(palette).not.toHaveProperty('activeBadgeBG');
      expect(palette).not.toHaveProperty('mainBtn');
    }
  });
});
