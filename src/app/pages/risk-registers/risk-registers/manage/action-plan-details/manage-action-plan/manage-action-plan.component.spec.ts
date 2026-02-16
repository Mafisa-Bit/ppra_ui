import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageActionPlanComponent } from './manage-action-plan.component';

describe('ManageActionPlanComponent', () => {
  let component: ManageActionPlanComponent;
  let fixture: ComponentFixture<ManageActionPlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageActionPlanComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ManageActionPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
