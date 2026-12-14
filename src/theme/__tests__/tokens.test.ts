import { darkColors, lightColors } from '../colors';
import { duration, logoPulse, splash, spring, swipe, tipWave } from '../motion';
import { opacity, shadows, sizes } from '../spacing';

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

describe('Stage 1 shadow and motion tokens', () => {
  it('shadows.card is the 1.1 favourite-button shadow', () => {
    expect(shadows.card).toEqual({ shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 });
  });

  it('no shadow preset carries a colour: it comes from colors.shadow', () => {
    for (const preset of Object.values(shadows)) expect(preset).not.toHaveProperty('shadowColor');
  });

  it('the card photo fades in over 400 ms', () => {
    expect(duration.cardFade).toBe(400);
  });
});

describe('Stage 1 follow-up tokens (values that had no token)', () => {
  it('press springs keep the 1.1 feel', () => {
    expect(spring.press.tab).toEqual({ scale: 0.85, speed: 40, bounciness: 8 });
    expect(spring.press.favourite).toEqual({ scale: 0.8, speed: 40, bounciness: 12 });
  });

  it('splash timings are the 1.1 ones', () => {
    expect(duration.splashMinVisible).toBe(2200);
    expect(duration.splashFadeOut).toBe(400);
    expect(duration.splashLogoIn).toBe(500);
    expect(duration.splashSweep).toBe(1300);
    expect(duration.splashLogoPulse).toBe(800);
  });

  it('the splash shows a full sheen pass and a full logo breath before it may fade', () => {
    expect(duration.splashMinVisible).toBeGreaterThanOrEqual(duration.splashSweep);
    expect(duration.splashMinVisible).toBeGreaterThanOrEqual(2 * duration.splashLogoPulse);
  });

  it('icon sizes named by role keep the 1.1 sizes, the letter scale is untouched', () => {
    expect(sizes.icon).toEqual({ xs: 12, s: 14, m: 18, l: 20, xl: 22, xxl: 26, tab: 24, back: 24, remove: 16 });
  });

  it('the photo scrim fades 56 pt below the status bar', () => {
    expect(sizes.scrimFade).toBe(56);
  });

  it('pressed and disabled are the only dimming steps a control uses', () => {
    expect(opacity.pressed).toBe(0.8);
    expect(opacity.disabled).toBe(0.5);
  });
});

describe('Stage 1 motion keyframes (the last raw animation values)', () => {
  it('splash: logo scales in from 0.8, the sheen goes 0.35 to 0.85 over half a screen', () => {
    expect(splash).toEqual({ logoScaleFrom: 0.8, sheenOpacity: { dim: 0.35, bright: 0.85 }, sheenTravel: 0.5 });
  });

  it('the logo breathes between 0.98 and 1.04, 2 s each way by default', () => {
    expect(logoPulse).toEqual({ from: 0.98, to: 1.04 });
    expect(duration.logoPulse).toBe(2000);
  });

  it('tip jar icons hop 350 ms apart, 3 pt up at 1.07', () => {
    expect(tipWave.offset).toEqual({ tipSmall: 0, tipMedium: 350, tipLarge: 700 });
    expect(tipWave.hop).toEqual({ rise: -3, scale: 1.07 });
  });

  it('the whole wave fits in one loop', () => {
    expect(Math.max(...Object.values(tipWave.offset))).toBeLessThan(duration.tipWave);
  });

  it('the swipe-to-delete row resists the finger twice', () => {
    expect(swipe.friction).toBe(2);
  });
});
