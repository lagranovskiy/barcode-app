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

  constructor(private snackBar: MatSnackBar) {}

  getroffen(frage: Spieltreffer) {
    this.snackBar.open(frage.tatsaechlicheScore + ' очков', undefined, {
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
