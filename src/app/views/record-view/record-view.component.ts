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
  readonly spiele: { titel: string; typ: Spieltyp }[] = [
    { titel: 'Плоды духа', typ: Spieltyp.FRUECHTE_DES_GEISTES },
    { titel: 'Чистое и нечистое', typ: Spieltyp.SAUBER_UNSAUBER },
    { titel: 'Апостолы', typ: Spieltyp.APOSTELN },
  ];

  constructor(private recordStorage: RecordStorageService) {}

  getRecordList(spieltyp: Spieltyp): Record[] {
    return this.recordStorage.readRecords(spieltyp).slice(0, 10);
  }

  clearStatistics(spieltyp: Spieltyp) {
    this.recordStorage.clear(spieltyp);
  }
}
