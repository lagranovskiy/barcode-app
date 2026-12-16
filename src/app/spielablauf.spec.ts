import { Type } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppModule } from './app.module';
import { Spieltyp } from './model/spieltyp.enum';
import { ApostelnComponent } from './views/aposteln/aposteln.component';
import { FruechteDesGeistesComponent } from './views/fruechte-des-geistes/fruechte-des-geistes.component';
import { RecordViewComponent } from './views/record-view/record-view.component';
import { SauberUnsauberComponent } from './views/sauber-unsauber/sauber-unsauber.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

type Spiel = ApostelnComponent | FruechteDesGeistesComponent | SauberUnsauberComponent;

const FRAGEN = Array.from({ length: 12 }, (_, i) => ({
  titel: 'Frage ' + i,
  score: 100,
  korrekt: i % 2 === 0,
  typ: 'EIGENSCHAFT',
}));

const SPIELE: [string, Type<Spiel>, Spieltyp][] = [
  ['Aposteln', ApostelnComponent, Spieltyp.APOSTELN],
  ['Früchte des Geistes', FruechteDesGeistesComponent, Spieltyp.FRUECHTE_DES_GEISTES],
  ['Sauber/Unsauber', SauberUnsauberComponent, Spieltyp.SAUBER_UNSAUBER],
];

/** Verhält sich wie der Scanner: tippt den Code und schließt mit Enter ab. */
function scanne(code: string) {
  [...code, 'Enter'].forEach((key) =>
    document.dispatchEvent(new KeyboardEvent('keydown', { key }))
  );
}

SPIELE.forEach(([name, komponente, spieltyp]) => {
  describe('Spielablauf ' + name, () => {
    let fixture: ComponentFixture<Spiel>;

    beforeEach(() => {
      localStorage.removeItem(spieltyp);
      TestBed.configureTestingModule({
    imports: [AppModule, RouterTestingModule],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
});
      fixture = TestBed.createComponent(komponente);
      fixture.detectChanges();
      TestBed.inject(HttpTestingController).expectOne(spieltyp).flush(FRAGEN);
    });

    afterEach(() => localStorage.removeItem(spieltyp));

    function starteSpiel() {
      fixture.componentInstance.spielerBereit({ name: 'Test', alter: 12 });
      fixture.detectChanges();
      tick(3000); // Countdown vor dem Spiel
      tick(0);
    }

    it('zählt einen doppelt gescannten Code nur einmal', fakeAsync(() => {
      starteSpiel();
      const spiel = fixture.componentInstance;
      const felder = [...spiel.spielfeldComponent.qrFelder];
      expect(new Set(felder.map((f) => f.aktuelleFrage?.titel)).size).toBe(9);

      const code = felder[0].aktuelleCode;
      scanne(code);
      scanne(code);
      expect(spiel.spieltreffer.length).toBe(1);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.treffer').length).toBe(1);

      tick(1000);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.treffer')).toBeNull();
      expect(felder[0].codeSichtbar).toBeTrue();
      scanne(felder[0].aktuelleCode);
      expect(spiel.spieltreffer.length).toBe(2);
      fixture.destroy();
    }));

    it('speichert den Rekord am Spielende und zeigt ihn an', fakeAsync(() => {
      starteSpiel();
      tick(60000);
      expect(fixture.componentInstance.spielLauft).toBeFalse();
      expect(JSON.parse(localStorage.getItem(spieltyp)!).length).toBe(1);

      const rekorde = TestBed.createComponent(RecordViewComponent);
      rekorde.detectChanges();
      expect(rekorde.nativeElement.querySelectorAll('tbody tr').length).toBe(1);

      rekorde.componentInstance.clearStatistics(spieltyp);
      rekorde.detectChanges();
      expect(rekorde.nativeElement.querySelectorAll('tbody tr').length).toBe(0);
      fixture.destroy();
    }));

    it('speichert nichts, wenn das Spiel verlassen wird', fakeAsync(() => {
      starteSpiel();
      tick(5000);
      fixture.destroy();
      tick(120000);
      expect(localStorage.getItem(spieltyp)).toBeNull();
    }));
  });
});
