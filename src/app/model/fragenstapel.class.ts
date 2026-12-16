import { Spielfrage } from './spielfrage.interface';

/**
 * Gemischter Stapel, aus dem alle Felder ihre Fragen ziehen. Eine Frage kommt
 * erst wieder, wenn alle anderen dran waren.
 */
export class Fragenstapel {
  private stapel: Spielfrage[] = [];

  constructor(private readonly fragen: Spielfrage[]) {}

  ziehe(): Spielfrage | undefined {
    if (this.stapel.length === 0) {
      this.stapel = this.mische();
    }
    return this.stapel.pop();
  }

  private mische(): Spielfrage[] {
    const gemischt = [...this.fragen];
    for (let i = gemischt.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [gemischt[i], gemischt[j]] = [gemischt[j], gemischt[i]];
    }
    return gemischt;
  }
}
