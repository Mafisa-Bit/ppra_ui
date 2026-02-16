import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageRiskControlComponent } from './manage-risk-control.component';

describe('ManageRiskControlComponent', () => {
  let component: ManageRiskControlComponent;
  let fixture: ComponentFixture<ManageRiskControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageRiskControlComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ManageRiskControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
