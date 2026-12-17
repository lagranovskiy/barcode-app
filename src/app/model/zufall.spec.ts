import { zufallszahl } from './zufall';

describe('zufallszahl', () => {
  it('liefert alle Werte samt beiden Grenzen etwa gleich oft', () => {
    const anzahl = new Map<number, number>();
    for (let i = 0; i < 80000; i++) {
      const z = zufallszahl(3, 10);
      anzahl.set(z, (anzahl.get(z) ?? 0) + 1);
    }
    expect([...anzahl.keys()].sort((a, b) => a - b)).toEqual([3, 4, 5, 6, 7, 8, 9, 10]);
    anzahl.forEach((n) => expect(Math.abs(n - 10000)).toBeLessThan(700));
  });
});
