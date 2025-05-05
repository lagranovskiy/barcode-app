import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AufgabenStasComponent } from './aufgaben-stas.component';

describe('FruechteDesGeistesComponent', () => {
  let component: AufgabenStasComponent;
  let fixture: ComponentFixture<AufgabenStasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AufgabenStasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AufgabenStasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
