import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppModule } from 'src/app/app.module';

import { QrFrageAnzeigeComponent } from './qr-frage-anzeige.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('QrFrageAnzeigeComponent', () => {
  let component: QrFrageAnzeigeComponent;
  let fixture: ComponentFixture<QrFrageAnzeigeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AppModule, RouterTestingModule],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
})
    .compileComponents();

    fixture = TestBed.createComponent(QrFrageAnzeigeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
