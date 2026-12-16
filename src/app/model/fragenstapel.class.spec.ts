import { Fragenstapel } from './fragenstapel.class';
import { Spielfrage } from './spielfrage.interface';
import { Treffertyp } from './treffertyp.enum';

describe('Fragenstapel', () => {
  const fragen: Spielfrage[] = Array.from({ length: 20 }, (_, i) => ({
    titel: 'Frage ' + i,
    score: 100,
    korrekt: true,
    typ: Treffertyp.EIGENSCHAFT,
  }));

  it('zeigt alle Fragen, bevor sich eine wiederholt', () => {
    const stapel = new Fragenstapel(fragen);
    for (let runde = 0; runde < 3; runde++) {
      const gezogen = new Set(fragen.map(() => stapel.ziehe()));
      expect(gezogen.size).toBe(fragen.length);
    }
  });

  it('liefert ohne Fragen nichts', () => {
    expect(new Fragenstapel([]).ziehe()).toBeUndefined();
  });
});
