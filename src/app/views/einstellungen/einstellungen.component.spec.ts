import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppModule } from 'src/app/app.module';
import { EinstellungenService } from 'src/app/services/einstellungen/einstellungen.service';
import { EinstellungenComponent } from './einstellungen.component';

describe('Einstellungen', () => {
  beforeEach(() => {
    localStorage.removeItem('maxVerlaengerung');
    TestBed.configureTestingModule({
      imports: [AppModule, RouterTestingModule],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  afterEach(() => localStorage.removeItem('maxVerlaengerung'));

  it('steht ohne Auswahl und bei ungültigem Wert auf 2 Minuten', () => {
    expect(new EinstellungenService().maxVerlaengerung).toBe(2);
    localStorage.setItem('maxVerlaengerung', '7');
    expect(new EinstellungenService().maxVerlaengerung).toBe(2);
  });

  it('speichert jede Stufe des Reglers', () => {
    const fixture = TestBed.createComponent(EinstellungenComponent);
    fixture.detectChanges();
    const regler: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(regler.value).toBe('1');

    [1, 2, 3, 4, Infinity].forEach((minuten, stufe) => {
      regler.value = String(stufe);
      regler.dispatchEvent(new Event('input'));
      expect(new EinstellungenService().maxVerlaengerung as number).toBe(minuten);
    });
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('output').textContent).toBe('Без ограничений');
  });
});
