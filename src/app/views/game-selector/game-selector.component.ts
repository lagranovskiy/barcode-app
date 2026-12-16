import { Spieltyp } from 'src/app/model/spieltyp.enum';
import { SpracheService } from 'src/app/services/sprache/sprache.service';
import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-game-selector-component',
    templateUrl: './game-selector.component.html',
    styleUrls: ['./game-selector.component.scss'],
    standalone: false
})
export class GameSelectorComponent implements OnInit {

  readonly spiele = [
    { typ: Spieltyp.FRUECHTE_DES_GEISTES, bude: 'bude-fruechte', bild: 'assets/fruechte.svg', pfad: '/fruechte-des-geistes' },
    { typ: Spieltyp.SAUBER_UNSAUBER, bude: 'bude-sauber', bild: 'assets/sauber-unsauber.svg', pfad: '/sauber-unsauber' },
    { typ: Spieltyp.APOSTELN, bude: 'bude-aposteln', bild: 'assets/aposteln.svg', pfad: '/aposteln' },
  ];

  constructor(readonly sprache: SpracheService) { }

  ngOnInit(): void {
  }

}
