import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrategicPlanListComponent } from './strategic-plan-list.component';

describe('StrategicPlanListComponent', () => {
  let component: StrategicPlanListComponent;
  let fixture: ComponentFixture<StrategicPlanListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrategicPlanListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StrategicPlanListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
