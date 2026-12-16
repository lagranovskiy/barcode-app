import { Spielfrage } from '../../model/spielfrage.interface';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Spieltyp } from 'src/app/model/spieltyp.enum';
import { Observable, switchMap } from 'rxjs';
import { SpracheService } from '../sprache/sprache.service';

@Injectable({
  providedIn: 'root'
})
export class FragenEinleseService {

  constructor(private httpClient: HttpClient, private spracheService: SpracheService) { }

  /**
   * Liest die Spielfragen in der gewählten Sprache aus, bei einem Sprachwechsel erneut.
   *
   * @param spielType typ des Spiels zum laden
   */
  leseFragebogen(spielType: Spieltyp): Observable<Spielfrage[]> {
    return this.spracheService.sprache$.pipe(
      switchMap((sprache) =>
        this.httpClient.get<Spielfrage[]>(
          sprache === 'de' ? spielType.replace('assets/', 'assets/de/') : spielType
        )
      )
    );
  }
}
