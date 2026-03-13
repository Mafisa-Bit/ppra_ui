import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageAppActionPlanComponent } from './manage-app-action-plan.component';

describe('ManageAppActionPlanComponent', () => {
  let component: ManageAppActionPlanComponent;
  let fixture: ComponentFixture<ManageAppActionPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageAppActionPlanComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ManageAppActionPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
