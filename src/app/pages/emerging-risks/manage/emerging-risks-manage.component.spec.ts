import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmergingRisksManageComponent } from './emerging-risks-manage.component';

describe('EmergingRisksManageComponent', () => {
  let component: EmergingRisksManageComponent;
  let fixture: ComponentFixture<EmergingRisksManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmergingRisksManageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EmergingRisksManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
