import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppModule } from 'src/app/app.module';

import { FruechteDesGeistesComponent } from './fruechte-des-geistes.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('FruechteDesGeistesComponent', () => {
  let component: FruechteDesGeistesComponent;
  let fixture: ComponentFixture<FruechteDesGeistesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AppModule, RouterTestingModule],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
})
    .compileComponents();

    fixture = TestBed.createComponent(FruechteDesGeistesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
