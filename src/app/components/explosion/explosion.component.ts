import { Component, ElementRef, NgZone, OnDestroy } from '@angular/core';

export type Explosionsart = 'richtig' | 'falsch' | 'bonus';

interface Teilchen {
  x: number;
  y: number;
  vx: number;
  vy: number;
  groesse: number;
  drehung: number;
  farbe: string;
  /** Ausschnitt des QR-Codes; ohne Ausschnitt ist es ein Funke */
  ausschnitt?: { x: number; y: number; breite: number };
}

const DAUER = 0.95;
const STUECKE_PRO_SEITE = 8;
const FUNKEN = 46;
const FARBEN: { [art in Explosionsart]: string[] } = {
  richtig: ['#ffbe2e', '#ff8a1f', '#ffffff', '#4fd08a'],
  falsch: ['#ff5a4d', '#d62f33', '#12303a', '#ffffff'],
  bonus: ['#ffbe2e', '#ffffff', '#6fdcf2', '#ffe08a'],
};

/**
 * Sprengt einen QR-Code: Der Code zerbricht in Stücke, dazu Feuerball,
 * Druckwelle und Funken. Läuft auf einem eigenen Canvas außerhalb von Angular,
 * damit neun Felder gleichzeitig flüssig bleiben.
 */
@Component({
  selector: 'app-explosion',
  template: '<canvas aria-hidden="true"></canvas>',
  styleUrls: ['./explosion.component.scss'],
  standalone: false,
})
export class ExplosionComponent implements OnDestroy {
  private bild = 0;

  constructor(private host: ElementRef<HTMLElement>, private zone: NgZone) {}

  /**
   * @param qrCode der getroffene Code; fehlt er, gibt es nur Feuerball und Funken
   */
  starte(qrCode: HTMLCanvasElement | null, art: Explosionsart) {
    cancelAnimationFrame(this.bild);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const leinwand = this.host.nativeElement.querySelector('canvas')!;
    const stift = leinwand.getContext('2d');
    const flaeche = leinwand.getBoundingClientRect();
    if (!stift || !flaeche.width) {
      return;
    }
    const dichte = Math.min(devicePixelRatio || 1, 2);
    leinwand.width = flaeche.width * dichte;
    leinwand.height = flaeche.height * dichte;
    stift.scale(dichte, dichte);

    const ziel = qrCode?.getBoundingClientRect();
    const seite = ziel?.width || flaeche.height * 0.35;
    const mitte = ziel
      ? { x: ziel.left - flaeche.left + seite / 2, y: ziel.top - flaeche.top + seite / 2 }
      : { x: flaeche.width / 2, y: flaeche.height / 2 };
    const teilchen = [
      ...(qrCode ? this.zerbreche(qrCode, mitte, seite) : []),
      ...this.funken(mitte, seite, FARBEN[art]),
    ];

    this.zone.runOutsideAngular(() => {
      const beginn = performance.now();
      const zeichne = () => {
        const t = (performance.now() - beginn) / 1000;
        stift.clearRect(0, 0, flaeche.width, flaeche.height);
        if (t >= DAUER) {
          return;
        }
        this.zeichneTeilchen(stift, teilchen, qrCode, seite, t);
        this.zeichneDruckwelle(stift, mitte, seite, FARBEN[art][0], t);
        this.zeichneFeuerball(stift, mitte, seite, FARBEN[art], t);
        this.bild = requestAnimationFrame(zeichne);
      };
      zeichne();
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.bild);
  }

  private zerbreche(qrCode: HTMLCanvasElement, mitte: { x: number; y: number }, seite: number): Teilchen[] {
    const stueck = seite / STUECKE_PRO_SEITE;
    const quelle = qrCode.width / STUECKE_PRO_SEITE;
    return Array.from({ length: STUECKE_PRO_SEITE ** 2 }, (_, i) => {
      const spalte = i % STUECKE_PRO_SEITE;
      const zeile = Math.floor(i / STUECKE_PRO_SEITE);
      const dx = (spalte + 0.5) * stueck - seite / 2;
      const dy = (zeile + 0.5) * stueck - seite / 2;
      const schub = 2 + Math.random() * 3;
      return {
        x: mitte.x + dx,
        y: mitte.y + dy,
        vx: dx * schub + (Math.random() - 0.5) * seite,
        vy: dy * schub - Math.random() * seite * 1.2,
        groesse: stueck,
        drehung: (Math.random() - 0.5) * 16,
        farbe: '',
        ausschnitt: { x: spalte * quelle, y: zeile * quelle, breite: quelle },
      };
    });
  }

  private funken(mitte: { x: number; y: number }, seite: number, farben: string[]): Teilchen[] {
    return Array.from({ length: FUNKEN }, (_, i) => {
      const winkel = (i / FUNKEN) * Math.PI * 2 + Math.random() * 0.3;
      const tempo = seite * (1.5 + Math.random() * 3);
      return {
        ...mitte,
        vx: Math.cos(winkel) * tempo,
        vy: Math.sin(winkel) * tempo,
        groesse: seite * (0.02 + Math.random() * 0.03),
        drehung: 0,
        farbe: farben[i % farben.length],
      };
    });
  }

  private zeichneTeilchen(
    stift: CanvasRenderingContext2D,
    teilchen: Teilchen[],
    qrCode: HTMLCanvasElement | null,
    seite: number,
    t: number
  ) {
    // Luftwiderstand bremst den Schub, die Schwerkraft zieht nach unten
    const weg = (1 - Math.exp(-3.5 * t)) / 3.5;
    const fall = seite * 1.6 * t * t;
    stift.globalAlpha = Math.min(1, (DAUER - t) / 0.35);
    for (const teil of teilchen) {
      const x = teil.x + teil.vx * weg;
      const y = teil.y + teil.vy * weg + fall;
      if (teil.ausschnitt && qrCode) {
        const { x: qx, y: qy, breite } = teil.ausschnitt;
        stift.save();
        stift.translate(x, y);
        stift.rotate(teil.drehung * t);
        stift.drawImage(qrCode, qx, qy, breite, breite, -teil.groesse / 2, -teil.groesse / 2, teil.groesse, teil.groesse);
        stift.restore();
      } else {
        const schweif = 0.07 * Math.exp(-3.5 * t);
        stift.strokeStyle = teil.farbe;
        stift.lineWidth = teil.groesse * (1 - t / DAUER);
        stift.lineCap = 'round';
        stift.beginPath();
        stift.moveTo(x - teil.vx * schweif, y - teil.vy * schweif);
        stift.lineTo(x, y);
        stift.stroke();
      }
    }
    stift.globalAlpha = 1;
  }

  private zeichneDruckwelle(
    stift: CanvasRenderingContext2D,
    mitte: { x: number; y: number },
    seite: number,
    farbe: string,
    t: number
  ) {
    const anteil = t / 0.45;
    if (anteil >= 1) {
      return;
    }
    stift.globalAlpha = 1 - anteil;
    stift.strokeStyle = farbe;
    stift.lineWidth = seite * 0.1 * (1 - anteil);
    stift.beginPath();
    stift.arc(mitte.x, mitte.y, seite * (0.3 + 0.9 * Math.sqrt(anteil)), 0, Math.PI * 2);
    stift.stroke();
    stift.globalAlpha = 1;
  }

  private zeichneFeuerball(
    stift: CanvasRenderingContext2D,
    mitte: { x: number; y: number },
    seite: number,
    farben: string[],
    t: number
  ) {
    const anteil = t / 0.4;
    if (anteil >= 1) {
      return;
    }
    const radius = seite * (0.35 + 0.4 * Math.sqrt(anteil));
    stift.globalAlpha = 1 - anteil ** 3;
    [
      { farbe: farben[1], mass: 1 },
      { farbe: farben[0], mass: 0.75 },
      { farbe: '#ffffff', mass: 0.45 * (1 - anteil) },
    ].forEach(({ farbe, mass }) => {
      stift.fillStyle = farbe;
      stift.beginPath();
      for (let zacke = 0; zacke < 24; zacke++) {
        const winkel = (zacke / 24) * Math.PI * 2;
        const r = radius * mass * (zacke % 2 ? 0.68 : 1 + 0.15 * Math.sin(zacke * 5));
        stift.lineTo(mitte.x + Math.cos(winkel) * r, mitte.y + Math.sin(winkel) * r);
      }
      stift.fill();
    });
    stift.globalAlpha = 1;
  }
}
