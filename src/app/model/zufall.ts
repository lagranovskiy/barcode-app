/** Ganze Zufallszahl von min bis max, beide Grenzen eingeschlossen. */
export function zufallszahl(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}
