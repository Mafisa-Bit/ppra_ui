import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectRiskTypeComponent } from './select-risk-type.component';

describe('SelectRiskTypeComponent', () => {
  let component: SelectRiskTypeComponent;
  let fixture: ComponentFixture<SelectRiskTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectRiskTypeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SelectRiskTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
