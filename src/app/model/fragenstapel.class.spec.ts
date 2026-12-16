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

  it('zeigt dasselbe Wort nie auf zwei Feldern gleichzeitig', () => {
    // Jedes Wort steckt doppelt im Stapel
    const stapel = new Fragenstapel([...fragen, ...fragen]);
    const felder: (Spielfrage | undefined)[] = Array(9).fill(undefined);
    for (let zug = 0; zug < 5000; zug++) {
      const feld = zug < 9 ? zug : Math.floor(Math.random() * 9);
      felder[feld] = stapel.ziehe(felder[feld]);
      const titel = felder.filter((f) => f).map((f) => f!.titel);
      expect(new Set(titel).size).toBe(titel.length);
    }
  });
});
