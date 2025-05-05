import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AufgabenInessaComponent } from './aufgaben-inessa.component';

describe('FruechteDesGeistesComponent', () => {
  let component: AufgabenInessaComponent;
  let fixture: ComponentFixture<AufgabenInessaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AufgabenInessaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AufgabenInessaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
