import { map, Observable, take, timer } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TimerService {
  /**
   * Zählt ab sofort von dauer - 1 bis 0 herunter und endet dann.
   * Wer sich abmeldet, hält den Countdown damit an.
   */
  erstelleCountdown(dauer: number, period: number): Observable<number> {
    return timer(0, period).pipe(
      take(dauer),
      map((vergangen) => dauer - 1 - vergangen)
    );
  }
}
