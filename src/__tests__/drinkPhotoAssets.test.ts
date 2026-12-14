import fs from 'fs';
import path from 'path';
import { CATALOGUE } from '../data/catalogue';

/**
 * The bundled catalogue photos (`assets/drinks/<id>.jpg`): one per free drink, all the
 * same shape, so a replaced photo cannot slip in at another size or format.
 */
const DIR = path.join(__dirname, '..', '..', 'assets', 'drinks');
const SIDE = 900;
/** The 58 photos are 33–88 KB at quality 82; a full-size original is over 1 MB. */
const MAX_BYTES = 150 * 1024;

/** Width, height and "baseline or progressive" from a JPEG's frame header. */
function jpegFrame(file: string): { width: number; height: number; baseline: boolean } | null {
  const data = fs.readFileSync(file);
  if (data[0] !== 0xff || data[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < data.length && data[i] === 0xff) {
    const marker = data[i + 1];
    if (marker === 0xc0 || marker === 0xc2) {
      return { height: data.readUInt16BE(i + 5), width: data.readUInt16BE(i + 7), baseline: marker === 0xc0 };
    }
    if (marker === 0xda) break;
    i += 2 + data.readUInt16BE(i + 2);
  }
  return null;
}

describe('bundled drink photos', () => {
  const files = fs.readdirSync(DIR).filter(name => name.endsWith('.jpg')).sort();

  it('one photo per catalogue drink, nothing else in the folder', () => {
    expect(files).toEqual(CATALOGUE.map(drink => `${drink.id}.jpg`).sort());
    expect(fs.readdirSync(DIR).filter(name => !name.startsWith('.')).sort()).toEqual(files);
  });

  it('every photo is a 900 × 900 baseline JPEG under 150 KB', () => {
    for (const name of files) {
      const file = path.join(DIR, name);
      expect({ name, ...jpegFrame(file) }).toEqual({ name, width: SIDE, height: SIDE, baseline: true });
      expect({ name, small: fs.statSync(file).size < MAX_BYTES }).toEqual({ name, small: true });
    }
  });
});
