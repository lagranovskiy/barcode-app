import { SpracheService } from 'src/app/services/sprache/sprache.service';
import { Spieltyp } from 'src/app/model/spieltyp.enum';
import { RecordStorageService } from './../../services/record-storage/record-storage.service';
import { Record } from '../../model/record.class';
import { Component } from '@angular/core';

@Component({
    selector: 'app-record-view',
    templateUrl: './record-view.component.html',
    styleUrls: ['./record-view.component.scss'],
    standalone: false
})
export class RecordViewComponent {
  readonly spiele: { typ: Spieltyp; rekorde: Record[] }[] = [
    { typ: Spieltyp.FRUECHTE_DES_GEISTES, rekorde: [] },
    { typ: Spieltyp.SAUBER_UNSAUBER, rekorde: [] },
    { typ: Spieltyp.APOSTELN, rekorde: [] },
  ];

  constructor(private recordStorage: RecordStorageService, readonly sprache: SpracheService) {
    this.ladeRekorde();
  }

  clearStatistics(spieltyp: Spieltyp) {
    this.recordStorage.clear(spieltyp);
    this.ladeRekorde();
  }

  private ladeRekorde() {
    for (const spiel of this.spiele) {
      spiel.rekorde = this.recordStorage.readRecords(spiel.typ).slice(0, 10);
    }
  }
}
