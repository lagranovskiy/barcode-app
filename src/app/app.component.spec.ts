import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('AppComponent', () => {
  it('zeigt die Navigation', () => {
    TestBed.configureTestingModule({
    imports: [AppModule, RouterTestingModule],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
});
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('header').textContent).toContain('J316 QR');
  });

  it('blendet die Navigation aus, solange ein Spielfeld zu sehen ist', () => {
    const navigation = document.createElement('app-navigation');
    const spielfeld = document.createElement('app-spielfeld');
    document.body.append(navigation, spielfeld);
    expect(getComputedStyle(navigation).display).toBe('none');
    spielfeld.remove();
    expect(getComputedStyle(navigation).display).not.toBe('none');
    navigation.remove();
  });
});
