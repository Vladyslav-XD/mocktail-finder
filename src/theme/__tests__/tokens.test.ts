import { darkColors, lightColors } from '../colors';

/**
 * Design-system Stage 1: the tokens added so that no raw value is left in UI code.
 * The values are the ones the 1.1 screens used; a change here is a visual change.
 */
describe('Stage 1 colour tokens', () => {
  it.each([
    ['light', lightColors],
    ['dark', darkColors],
  ])('%s: splash and photo backdrop are the same in both themes', (_name, c) => {
    expect(c.splashGradient).toEqual(['#00BBA7', '#0092B8', '#007A9A']);
    expect(c.splashBubbles).toEqual(['#4DF0E0', '#00C8F2', '#00E8C6']);
    expect(c.photoBackdrop).toBe('#0B0F14');
  });

  it('icons without a colour fall back to tokens that exist in both themes', () => {
    for (const c of [lightColors, darkColors]) {
      expect(c.textMuted).toMatch(/^#[0-9A-F]{6}$/i);
      expect(c.categoryTitle).toMatch(/^#[0-9A-F]{6}$/i);
      expect(c.onGradient).toBe('#FFFFFF');
    }
  });
});
