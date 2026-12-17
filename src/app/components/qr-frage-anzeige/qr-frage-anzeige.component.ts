import { TimerService } from './../../services/timer/timer.service';
import { Spieltreffer } from './../../model/spieltreffer.class';
import {
  Subscription,
} from 'rxjs';
import { Spielfrage } from './../../model/spielfrage.interface';
import { Fragenstapel } from './../../model/fragenstapel.class';
import { SpracheService } from 'src/app/services/sprache/sprache.service';
import { ExplosionComponent } from '../explosion/explosion.component';
import {
  Component,
  ElementRef,
  ViewChild,
  OnInit,
  Input,
  OnDestroy,
  Output,
  EventEmitter,
} from '@angular/core';
import { Treffertyp } from 'src/app/model/treffertyp.enum';
import { zufallszahl } from 'src/app/model/zufall';

@Component({
    selector: 'app-qr-frage-anzeige',
    templateUrl: './qr-frage-anzeige.component.html',
    styleUrls: ['./qr-frage-anzeige.component.scss'],
    host: { '[class.getroffen]': '!!letzterTreffer' },
    standalone: false
})
export class QrFrageAnzeigeComponent implements OnInit, OnDestroy {
  @Input()
  spielerAlter!: number;

  @Output()
  readonly qrcodeGetroffen: EventEmitter<Spieltreffer> = new EventEmitter<Spieltreffer>();

  @ViewChild(ExplosionComponent) private explosion!: ExplosionComponent;

  aktuelleCode!: string;
  aktuelleFrage: Spielfrage | undefined;

  /** Treffer, dessen Explosion gerade zu sehen ist */
  letzterTreffer: Spieltreffer | undefined;

  aktuelleScore: number = 0;
  aktuelleIcon: string = './assets/target.png';

  minShowTime: number = 3;
  maxShowTime: number = 10;

  spielLauft: boolean = false;
  codeSichtbar: boolean = false;

  private fragenstapel: Fragenstapel = new Fragenstapel([]);
  /** Bleibt auch nach einem Treffer gesetzt, bis das Feld die nächste Frage zieht */
  private gezogeneFrage: Spielfrage | undefined;
  private ablaufSubscription: Subscription | undefined;

  constructor(
    private timerService: TimerService,
    private host: ElementRef<HTMLElement>,
    private sprache: SpracheService
  ) {}

  ngOnInit(): void {}

  shoot(shootCode: string) {
    if (this.aktuelleFrage == undefined) {
      return;
    }

    if (this.aktuelleCode === shootCode) {
      var spieltreffer: Spieltreffer = new Spieltreffer();
      spieltreffer.titel = this.aktuelleFrage.titel;
      spieltreffer.typ = this.aktuelleFrage.typ;
      spieltreffer.tatsaechlicheScore = this.aktuelleScore;
      spieltreffer.verwendeteCode = shootCode;
      spieltreffer.antwortKorrekt = this.aktuelleFrage.korrekt;

      if (!spieltreffer.antwortKorrekt) {
        spieltreffer.scoreNegieren();
      }

      // Ohne aktuelle Frage zählt ein zweiter Scan desselben Codes nicht noch einmal
      this.aktuelleFrage = undefined;
      this.pauseUndNaechsteFrage();
      this.qrcodeGetroffen.emit(spieltreffer);
      this.explodiere(spieltreffer);
    }
  }

  punkteText(typ: Treffertyp, punkte: number): string {
    switch (typ) {
      case Treffertyp.ZUSATZZEIT:
        return punkte + ' ' + this.sprache.texte.sekundenKurz;
      case Treffertyp.DOPPELTE_SCORE:
        return '×2';
      case Treffertyp.EIGENSCHAFT:
        return '' + punkte;
    }
  }

  private explodiere(treffer: Spieltreffer) {
    this.letzterTreffer = treffer;
    const art =
      treffer.typ !== Treffertyp.EIGENSCHAFT
        ? 'bonus'
        : treffer.antwortKorrekt
        ? 'richtig'
        : 'falsch';
    this.explosion.starte(
      this.host.nativeElement.querySelector<HTMLCanvasElement>('qrcode canvas'),
      art
    );
  }

  start(fragenstapel: Fragenstapel) {
    this.fragenstapel = fragenstapel;
    this.gezogeneFrage = undefined;
    this.createComplexitySettings();

    this.spielLauft = true;
    this.codeSichtbar = true;

    this.startQrAnzeige();
  }

  stop() {
    this.letzterTreffer = undefined;
    this.ablaufSubscription?.unsubscribe();
    this.aktuelleFrage = undefined;
    this.aktuelleCode = '';
    this.spielLauft = false;
    this.codeSichtbar = false;
  }

  ngOnDestroy(): void {
    this.stop();
  }

  /**
   * Rekursive Method der verwendet wird um die Qr Codes nacheinander anzuzeigen.
   */
  private startQrAnzeige() {
    var qrCodeAnzeigenZeit = zufallszahl(this.minShowTime, this.maxShowTime);
    this.letzterTreffer = undefined;
    this.getNeueZufallsfrage();

    this.ablaufSubscription?.unsubscribe();
    this.ablaufSubscription = this.timerService
      .erstelleCountdown(qrCodeAnzeigenZeit * 2, 500)
      .subscribe({
        next: () => {
          if (this.aktuelleFrage == undefined) {
            return;
          }
          if (this.aktuelleFrage.typ === Treffertyp.EIGENSCHAFT) {
            /**
             * Bei jedem call wollen wir die tatsächliche Punkte reduzieren jedoch nicht um mehr als 5%
             */
            var maxPunktabzug = this.aktuelleFrage?.score / 20;
            var punktabzug = Math.floor(Math.random() * maxPunktabzug);
            if (this.aktuelleScore - punktabzug <= 0) {
              this.aktuelleScore = 0;
            } else {
              this.aktuelleScore = this.aktuelleScore - punktabzug;
            }
          }
        },
        complete: () => this.pauseUndNaechsteFrage(),
      });
  }

  /**
   * Blendet den Code kurz aus und zeigt danach die nächste Frage.
   */
  private pauseUndNaechsteFrage() {
    this.codeSichtbar = false;
    this.ablaufSubscription?.unsubscribe();
    this.ablaufSubscription = this.timerService
      .erstelleCountdown(2, 1000)
      .subscribe({
        complete: () => {
          this.codeSichtbar = true;
          this.startQrAnzeige();
        },
      });
  }

  private getNeueZufallsfrage() {
    this.gezogeneFrage = this.fragenstapel.ziehe(this.gezogeneFrage);
    this.aktuelleFrage = this.gezogeneFrage;
    if (this.aktuelleFrage == undefined) {
      return;
    }
    this.aktuelleCode = '' + zufallszahl(1000000, 9999999);
    this.aktuelleScore = this.aktuelleFrage.score;
    this.aktuelleIcon = this.updateIcon();
  }

  private updateIcon(): string {
    switch (this.aktuelleFrage?.typ) {
      case Treffertyp.DOPPELTE_SCORE:
        return './assets/money.png';
      case Treffertyp.EIGENSCHAFT:
        return './assets/target.png';
      case Treffertyp.ZUSATZZEIT:
        return './assets/time.png';
    }
    return './assets/target.png';
  }

  private createComplexitySettings() {
    if (this.spielerAlter <= 7) {
      this.minShowTime = 10;
      this.maxShowTime = 20;
    } else if (this.spielerAlter <= 9) {
      this.minShowTime = 8;
      this.maxShowTime = 18;
    } else if (this.spielerAlter <= 11) {
      this.minShowTime = 6;
      this.maxShowTime = 14;
    } else if (this.spielerAlter <= 13) {
      this.minShowTime = 4;
      this.maxShowTime = 12;
    } else if (this.spielerAlter <= 16) {
      this.minShowTime = 3;
      this.maxShowTime = 10;
    } else if (this.spielerAlter > 50) {
      this.minShowTime = 2;
      this.maxShowTime = 5;
    } else {
      this.minShowTime = 3;
      this.maxShowTime = 9;
    }
  }
}
