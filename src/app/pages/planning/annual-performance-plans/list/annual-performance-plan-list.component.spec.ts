import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnualPerformancePlanListComponent } from './annual-performance-plan-list.component';

describe('AnnualPerformancePlanListComponent', () => {
  let component: AnnualPerformancePlanListComponent;
  let fixture: ComponentFixture<AnnualPerformancePlanListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnnualPerformancePlanListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AnnualPerformancePlanListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
