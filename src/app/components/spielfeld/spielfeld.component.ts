import { EinstellungenService } from 'src/app/services/einstellungen/einstellungen.service';
import { Treffertyp } from 'src/app/model/treffertyp.enum';
import { Spieltreffer } from './../../model/spieltreffer.class';
import { QrFrageAnzeigeComponent } from './../qr-frage-anzeige/qr-frage-anzeige.component';
import { Fragenstapel } from './../../model/fragenstapel.class';
import { Spielfrage } from './../../model/spielfrage.interface';
import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  ViewChildren,
} from '@angular/core';

@Component({
    selector: 'app-spielfeld',
    templateUrl: './spielfeld.component.html',
    styleUrls: ['./spielfeld.component.scss'],
    host: {
        '(document:keydown)': 'handleKeyboardEvent($event)',
    },
    standalone: false
})
export class SpielfeldComponent implements OnInit {
  @Input()
  spielfragen: Spielfrage[] = [];

  @Input()
  spielerAlter: number = 10;

  @Output()
  readonly qrcodeGetroffen: EventEmitter<Spieltreffer> = new EventEmitter<Spieltreffer>();

  @ViewChildren(QrFrageAnzeigeComponent) qrFelder!: QrFrageAnzeigeComponent[];

  aktuellerQrCode: string = '';

  /** Sekunden, um die sich das laufende Spiel noch verlängern darf */
  private restVerlaengerung = 0;

  constructor(private einstellungen: EinstellungenService) {}

  shoot(shootCode: any) {
    this.qrFelder.forEach((feld) => feld.shoot(shootCode));
  }

  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      // Das Enter des Scanners darf keinen fokussierten Knopf auslösen
      event.preventDefault();
      this.shoot(this.aktuellerQrCode);
      this.aktuellerQrCode = '';
    } else if (event.key.length === 1) {
      // Tasten wie Shift gehören nicht zum Code
      this.aktuellerQrCode += event.key;
    }
  }

  /** Verbucht gewonnene Extra Zeit und liefert die Sekunden, die davon noch erlaubt sind. */
  verlaengere(sekunden: number): number {
    const erlaubt = Math.min(sekunden, this.restVerlaengerung);
    this.restVerlaengerung -= erlaubt;
    return erlaubt;
  }

  start() {
    this.restVerlaengerung = this.einstellungen.maxVerlaengerung * 60;
    this.aktuellerQrCode = '';
    const fragenstapel = new Fragenstapel(
      this.spielfragen,
      (frage) => frage.typ !== Treffertyp.ZUSATZZEIT || frage.score <= this.restVerlaengerung
    );
    this.qrFelder.forEach((feld) => feld.start(fragenstapel));
  }

  stop() {
    this.qrFelder.forEach((feld) => feld.stop());
  }

  ngOnInit(): void {}
}
