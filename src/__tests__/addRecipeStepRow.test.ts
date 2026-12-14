import fs from 'fs';
import path from 'path';
import { sizes, spacing, type } from '../theme';

/**
 * Add Recipe, "Preparation steps": the number circle and the remove button sit beside a
 * multiline field that grows downwards, so both are centred on its first line, not on
 * the whole field.
 */
const source = fs.readFileSync(path.join(__dirname, '..', 'screens', 'AddRecipeScreen.tsx'), 'utf8');

describe('Add Recipe step row', () => {
  it('the first text line of a field is centred in sizes.input', () => {
    const firstLineCentre = sizes.hairline + spacing.sm + type.body.lineHeight / 2;
    expect(firstLineCentre).toBe(sizes.input / 2);
  });

  it('the number circle is centred on that line', () => {
    expect(source).toMatch(/stepCircle: \{[^}]*marginTop: \(sizes\.input - sizes\.stepNumber\) \/ 2,/);
    expect((sizes.input - sizes.stepNumber) / 2 + sizes.stepNumber / 2).toBe(sizes.input / 2);
  });

  it('the remove button is centred on that line', () => {
    expect(source).toContain('marginTop: (sizes.input - sizes.tile) / 2');
    expect((sizes.input - sizes.tile) / 2 + sizes.tile / 2).toBe(sizes.input / 2);
  });
});
