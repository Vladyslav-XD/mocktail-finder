import { darkColors, lightColors } from '../colors';
import { sizes } from '../spacing';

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

describe('Stage 1 size tokens', () => {
  it('keeps the 1.1 measurements that had no token', () => {
    expect(sizes.cardPhoto).toBe(180);
    expect(sizes.tabBar).toBe(80);
    expect(sizes.listBottomInset).toBe(100);
    expect(sizes.titleCardOverlap).toBe(40);
    expect(sizes.splashLogo).toBe(100);
  });

  it('a scrolling screen clears the tab bar, and the toast floats above it', () => {
    expect(sizes.listBottomInset).toBeGreaterThan(sizes.tabBar);
    expect(sizes.toastBottom).toBeGreaterThan(sizes.tabBar);
  });

  it('the Surprise title card overlaps less than the photo is tall', () => {
    expect(sizes.titleCardOverlap).toBeLessThan(sizes.recipePhoto);
  });
});
