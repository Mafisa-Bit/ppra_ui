import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrategicPlanManageComponent } from './strategic-plan-manage.component';

describe('StrategicPlanManageComponent', () => {
  let component: StrategicPlanManageComponent;
  let fixture: ComponentFixture<StrategicPlanManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrategicPlanManageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StrategicPlanManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
