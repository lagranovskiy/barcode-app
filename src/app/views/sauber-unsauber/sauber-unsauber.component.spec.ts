import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppModule } from 'src/app/app.module';

import { SauberUnsauberComponent } from './sauber-unsauber.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('SauberUnsauberComponent', () => {
  let component: SauberUnsauberComponent;
  let fixture: ComponentFixture<SauberUnsauberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AppModule, RouterTestingModule],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
})
    .compileComponents();

    fixture = TestBed.createComponent(SauberUnsauberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
