import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmergingRiskListComponent } from './emerging-risk-list.component';

describe('EmergingRiskListComponent', () => {
  let component: EmergingRiskListComponent;
  let fixture: ComponentFixture<EmergingRiskListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmergingRiskListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EmergingRiskListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
