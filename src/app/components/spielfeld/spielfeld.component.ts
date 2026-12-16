import { SpracheService } from 'src/app/services/sprache/sprache.service';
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
import { MatSnackBar } from '@angular/material/snack-bar';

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

  constructor(private snackBar: MatSnackBar, private sprache: SpracheService) {}

  getroffen(frage: Spieltreffer) {
    this.snackBar.open(frage.tatsaechlicheScore + ' ' + this.sprache.texte.punkte, undefined, {
      duration: 1000,
      verticalPosition: 'top',
      horizontalPosition: 'center',
    });
    this.qrcodeGetroffen.emit(frage);
  }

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

  start() {
    this.aktuellerQrCode = '';
    const fragenstapel = new Fragenstapel(this.spielfragen);
    this.qrFelder.forEach((feld) => feld.start(fragenstapel));
  }

  stop() {
    this.qrFelder.forEach((feld) => feld.stop());
  }

  ngOnInit(): void {}
}
