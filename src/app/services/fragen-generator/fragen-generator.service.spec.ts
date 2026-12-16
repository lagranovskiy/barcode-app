import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { FragenEinleseService } from './fragen-generator.service';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('FragenGeneratorService', () => {
  let service: FragenEinleseService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [], providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()] });
    service = TestBed.inject(FragenEinleseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
