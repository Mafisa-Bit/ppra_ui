import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageStrategicOutcomeComponent } from './manage-strategic-outcome.component';

describe('ManageStrategicOutcomeComponent', () => {
  let component: ManageStrategicOutcomeComponent;
  let fixture: ComponentFixture<ManageStrategicOutcomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageStrategicOutcomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ManageStrategicOutcomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
