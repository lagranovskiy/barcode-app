import { Spielfrage } from './spielfrage.interface';
import { zufallszahl } from './zufall';

/**
 * Gemischter Stapel, aus dem alle Felder ihre Fragen ziehen. Eine Frage kommt
 * erst wieder, wenn alle anderen dran waren, und dasselbe Wort steht nie
 * gleichzeitig auf zwei Feldern.
 */
export class Fragenstapel {
  private stapel: Spielfrage[] = [];
  private readonly sichtbar = new Set<string>();

  /** @param erlaubt Eine Frage, die einmal nicht mehr erlaubt ist, kommt in diesem Spiel nicht wieder */
  constructor(
    private readonly fragen: Spielfrage[],
    private readonly erlaubt: (frage: Spielfrage) => boolean = () => true
  ) {}

  /** @param vorherige Frage, die das Feld bisher gezeigt hat und jetzt freigibt */
  ziehe(vorherige?: Spielfrage): Spielfrage | undefined {
    if (vorherige) {
      this.sichtbar.delete(vorherige.titel);
    }
    this.stapel = this.stapel.filter(this.erlaubt);
    if (this.stapel.length === 0) {
      this.stapel = this.mische();
    }

    let index = this.letzteFreie();
    if (index < 0 && this.fragen.some((f) => this.erlaubt(f) && !this.sichtbar.has(f.titel))) {
      // Der Rest des Stapels steht schon auf dem Spielfeld: neue Runde darunterlegen
      this.stapel = [...this.mische(), ...this.stapel];
      index = this.letzteFreie();
    }

    const [frage] = this.stapel.splice(index, 1);
    if (frage) {
      this.sichtbar.add(frage.titel);
    }
    return frage;
  }

  private letzteFreie(): number {
    for (let i = this.stapel.length - 1; i >= 0; i--) {
      if (!this.sichtbar.has(this.stapel[i].titel)) {
        return i;
      }
    }
    return -1;
  }

  private mische(): Spielfrage[] {
    const gemischt = this.fragen.filter(this.erlaubt);
    for (let i = gemischt.length - 1; i > 0; i--) {
      const j = zufallszahl(0, i);
      [gemischt[i], gemischt[j]] = [gemischt[j], gemischt[i]];
    }
    return gemischt;
  }
}
