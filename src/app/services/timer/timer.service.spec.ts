import { fakeAsync, tick } from '@angular/core/testing';
import { TimerService } from './timer.service';

describe('TimerService', () => {
  const service = new TimerService();

  it('zählt bis 0 herunter und endet', fakeAsync(() => {
    const werte: number[] = [];
    let fertig = false;
    service.erstelleCountdown(3, 1000).subscribe({
      next: (wert) => werte.push(wert),
      complete: () => (fertig = true),
    });
    tick(1999);
    expect(fertig).toBeFalse();
    tick(1);
    expect(werte).toEqual([2, 1, 0]);
    expect(fertig).toBeTrue();
  }));

  it('hält nach dem Abmelden an', fakeAsync(() => {
    // fakeAsync schlägt fehl, wenn der Timer weiterliefe
    const subscription = service.erstelleCountdown(10, 1000).subscribe();
    tick(1000);
    subscription.unsubscribe();
    expect(subscription.closed).toBeTrue();
  }));
});
