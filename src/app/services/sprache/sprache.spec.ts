import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppModule } from 'src/app/app.module';
import { Spielfrage } from 'src/app/model/spielfrage.interface';
import { Spieltyp } from 'src/app/model/spieltyp.enum';
import { Treffertyp } from 'src/app/model/treffertyp.enum';
import { GameSelectorComponent } from 'src/app/views/game-selector/game-selector.component';
import { FragenEinleseService } from '../fragen-generator/fragen-generator.service';
import { SpracheService } from './sprache.service';

describe('Sprache', () => {
  beforeEach(() => {
    localStorage.removeItem('sprache');
    TestBed.configureTestingModule({
      imports: [AppModule, RouterTestingModule],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  afterEach(() => localStorage.removeItem('sprache'));

  it('startet russisch und merkt sich die Auswahl', () => {
    const sprache = TestBed.inject(SpracheService);
    expect(sprache.aktuell).toBe('ru');
    sprache.waehle('de');
    expect(new SpracheService().aktuell).toBe('de');
  });

  it('übersetzt die Startseite', () => {
    const fixture = TestBed.createComponent(GameSelectorComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Апостолы');
    TestBed.inject(SpracheService).waehle('de');
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Die Apostel');
  });

  it('lädt die Fragen nach einem Sprachwechsel neu', () => {
    const http = TestBed.inject(HttpTestingController);
    const geladen: Spielfrage[][] = [];
    TestBed.inject(FragenEinleseService)
      .leseFragebogen(Spieltyp.APOSTELN)
      .subscribe((fragen) => geladen.push(fragen));
    http.expectOne('assets/aposteln.json').flush([]);
    TestBed.inject(SpracheService).waehle('de');
    http.expectOne('assets/de/aposteln.json').flush([]);
    expect(geladen.length).toBe(2);
  });

  Object.values(Spieltyp).forEach((typ) => {
    [typ, typ.replace('assets/', 'assets/de/')].forEach((datei) => {
      it(datei + ' enthält gültige Fragen', async () => {
        const fragen: Spielfrage[] = await (await fetch('/' + datei)).json();
        expect(fragen.length).toBeGreaterThan(9);
        for (const frage of fragen) {
          expect(frage.titel).toBeTruthy();
          expect(frage.score).toBeGreaterThan(0);
          expect(typeof frage.korrekt).toBe('boolean');
          expect(Object.values(Treffertyp)).toContain(frage.typ);
        }
      });
    });
  });
});
