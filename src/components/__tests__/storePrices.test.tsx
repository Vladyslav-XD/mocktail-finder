import fs from 'fs';
import path from 'path';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TipCard, TipKind } from '../TipCard';
import { Button } from '../Button';
import { priceMinFontScale } from '../../theme/typography';

// No type package for it in this project, and none is needed for these few calls.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const TestRenderer = require('react-test-renderer');
const { act } = TestRenderer;

// Reduce Motion on: the cards rest (no icon wave, no timers), which is all a layout test needs.
jest.mock('../../theme/motion', () => ({
  ...jest.requireActual('../../theme/motion'),
  useReduceMotion: () => true,
}));

/**
 * 1.2.1: a long StoreKit price ("19,99 USD") wrapped to two lines in the tip cards and made
 * one card taller than the others. Jest has no layout engine, so heights cannot be measured
 * here; these tests pin what makes the layout right — one line, shrink to fit, centred, the
 * string untouched — and the simulator screenshots (STATUS.md) show the result.
 */
const ROW = ['19,99 USD', '1 999,00 RSD', '€4.99'];
// The same long prices with no-break spaces, as a price formatter may write them.
const NBSP = String.fromCharCode(0xa0);
const NO_BREAK = [`19,99${NBSP}USD`, `1${NBSP}999,00${NBSP}RSD`];
const KINDS: TipKind[] = ['tipSmall', 'tipMedium', 'tipLarge'];

function render(element: React.ReactElement) {
  let tree: any;
  act(() => {
    tree = TestRenderer.create(element);
  });
  return tree;
}

function unmount(tree: any) {
  act(() => tree.unmount());
}

/** The <Text> whose own child is exactly this string. */
function textNode(tree: any, value: string) {
  return tree.root.findAll((n: any) => n.type === Text && n.props.children === value)[0];
}

function tipRow(prices: string[]) {
  return render(
    <View>
      {prices.map((price, i) => (
        <TipCard
          key={price}
          kind={KINDS[i % KINDS.length]}
          label="Lemonade"
          price={price}
          busy={false}
          thanked={false}
          thanksLabel="Thank you!"
          onPress={() => {}}
        />
      ))}
    </View>
  );
}

describe('tip cards with long StoreKit prices', () => {
  it.each([...ROW, ...NO_BREAK])('"%s" is shown exactly as StoreKit returns it, on one line, centred', price => {
    // The three prices from the bug report sit together in one row, as in About.
    const tree = tipRow(ROW.includes(price) ? ROW : [price]);
    const node = textNode(tree, price);
    expect(node).toBeDefined();
    expect(node.props.numberOfLines).toBe(1);
    expect(node.props.adjustsFontSizeToFit).toBe(true);
    expect(node.props.minimumFontScale).toBe(priceMinFontScale);
    expect(StyleSheet.flatten(node.props.style).textAlign).toBe('center');
    unmount(tree);
  });

  it('the price has the full card width to fit into', () => {
    const tree = tipRow(['1 999,00 RSD']);
    const wrapper = textNode(tree, '1 999,00 RSD').parent;
    expect(StyleSheet.flatten(wrapper.props.style).alignSelf).toBe('stretch');
    unmount(tree);
  });

  it('the price is part of what VoiceOver reads, unchanged', () => {
    const tree = tipRow(['1 999,00 RSD']);
    const card = tree.root.findAll((n: any) => n.props.accessibilityRole === 'button')[0];
    expect(card.props.accessibilityLabel).toBe('Lemonade, 1 999,00 RSD');
    unmount(tree);
  });

  it('an unreachable store still shows the dash on one line', () => {
    const tree = render(
      <TipCard kind="tipSmall" label="Lemonade" price={null} busy={false} thanked={false} thanksLabel="Thank you!" onPress={() => {}} />
    );
    expect(textNode(tree, '—').props.numberOfLines).toBe(1);
    unmount(tree);
  });

  it('the three cards in About stretch to one height', () => {
    // AboutScreen needs the whole app around it to render, so its style is read from the source.
    const source = fs.readFileSync(path.join(__dirname, '..', '..', 'screens', 'AboutScreen.tsx'), 'utf8');
    const tipRowStyle = /tipRow: \{([^}]*)\}/.exec(source)?.[1] ?? '';
    expect(tipRowStyle).toMatch(/alignItems: 'stretch'/);
    expect(tipRowStyle).not.toMatch(/flex-start/);
  });

  it('the minimum scale keeps a shrunk price readable', () => {
    expect(priceMinFontScale).toBeGreaterThanOrEqual(0.7);
    expect(priceMinFontScale).toBeLessThan(1);
  });
});

describe('buy buttons with long StoreKit prices', () => {
  it.each(['Unlock collection · 1 999,00 RSD', 'Відкрити колекцію · 1 999,00 RSD', 'Get Pro · 19,99 USD'])(
    '"%s" stays on one line and shrinks instead of losing the end of the price',
    label => {
      const tree = render(<Button label={label} icon={() => <View />} onPress={() => {}} />);
      const node = textNode(tree, label);
      expect(node).toBeDefined();
      expect(node.props.numberOfLines).toBe(1);
      expect(node.props.adjustsFontSizeToFit).toBe(true);
      expect(node.props.minimumFontScale).toBe(priceMinFontScale);
      // Without this a label next to an icon is laid out at its full width and runs past the edge.
      expect(StyleSheet.flatten(node.props.style).flexShrink).toBe(1);
      unmount(tree);
    }
  );
});
