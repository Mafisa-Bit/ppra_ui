import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnualPerformancePlanManageComponent } from './annual-performance-plan-manage.component';

describe('AnnualPerformancePlanManageComponent', () => {
  let component: AnnualPerformancePlanManageComponent;
  let fixture: ComponentFixture<AnnualPerformancePlanManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnnualPerformancePlanManageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AnnualPerformancePlanManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
