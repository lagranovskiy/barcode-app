import { Component } from '@angular/core';
import {
  EinstellungenService,
  VERLAENGERUNGEN,
} from 'src/app/services/einstellungen/einstellungen.service';
import { SpracheService } from 'src/app/services/sprache/sprache.service';

@Component({
    selector: 'app-einstellungen',
    templateUrl: './einstellungen.component.html',
    styleUrls: ['./einstellungen.component.scss'],
    standalone: false
})
export class EinstellungenComponent {
  readonly stufen = VERLAENGERUNGEN;

  constructor(
    readonly einstellungen: EinstellungenService,
    readonly sprache: SpracheService
  ) {}

  get stufe(): number {
    return this.stufen.indexOf(this.einstellungen.maxVerlaengerung);
  }

  get unbegrenzt(): boolean {
    return this.einstellungen.maxVerlaengerung === Infinity;
  }

  waehle(stufe: string) {
    this.einstellungen.maxVerlaengerung = this.stufen[Number(stufe)];
  }
}
