import { Injectable } from '@angular/core';

const SPEICHERSCHLUESSEL = 'maxVerlaengerung';

/** Wählbare Grenzen in Minuten, in der Reihenfolge des Schiebereglers */
export const VERLAENGERUNGEN = [1, 2, 3, 4, Infinity] as const;
export type Verlaengerung = (typeof VERLAENGERUNGEN)[number];

const STANDARD: Verlaengerung = 2;

/**
 * Einstellungen, die für alle Spiele in diesem Browser gelten.
 */
@Injectable({
  providedIn: 'root',
})
export class EinstellungenService {
  private verlaengerung: Verlaengerung = this.lade();

  /** So viele Minuten darf „Extra Zeit“ ein Spiel insgesamt verlängern. */
  get maxVerlaengerung(): Verlaengerung {
    return this.verlaengerung;
  }

  set maxVerlaengerung(minuten: Verlaengerung) {
    this.verlaengerung = minuten;
    localStorage.setItem(SPEICHERSCHLUESSEL, String(minuten));
  }

  private lade(): Verlaengerung {
    const gespeichert = Number(localStorage.getItem(SPEICHERSCHLUESSEL));
    return VERLAENGERUNGEN.find((v) => v === gespeichert) ?? STANDARD;
  }
}
