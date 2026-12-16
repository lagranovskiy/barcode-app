import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppModule } from 'src/app/app.module';

import { SpielerdatenComponent } from './spielerdaten.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('SpielerdatenComponent', () => {
  let component: SpielerdatenComponent;
  let fixture: ComponentFixture<SpielerdatenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AppModule, RouterTestingModule],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
})
    .compileComponents();

    fixture = TestBed.createComponent(SpielerdatenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
