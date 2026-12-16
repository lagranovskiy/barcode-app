import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Sprache, Texte, TEXTE } from './texte';

const SPEICHERSCHLUESSEL = 'sprache';

/**
 * Merkt sich die gewählte Sprache. Ohne Auswahl ist die App russisch.
 */
@Injectable({
  providedIn: 'root',
})
export class SpracheService {
  private readonly sprache = new BehaviorSubject<Sprache>(
    localStorage.getItem(SPEICHERSCHLUESSEL) === 'de' ? 'de' : 'ru'
  );

  readonly sprache$: Observable<Sprache> = this.sprache.asObservable();

  constructor() {
    document.documentElement.lang = this.aktuell;
  }

  get aktuell(): Sprache {
    return this.sprache.value;
  }

  get texte(): Texte {
    return TEXTE[this.aktuell];
  }

  waehle(sprache: Sprache) {
    localStorage.setItem(SPEICHERSCHLUESSEL, sprache);
    document.documentElement.lang = sprache;
    this.sprache.next(sprache);
  }
}
