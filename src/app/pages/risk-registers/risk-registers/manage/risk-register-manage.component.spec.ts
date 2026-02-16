import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RiskRegisterManageComponent } from './risk-register-manage.component';

describe('RiskRegisterManageComponent', () => {
  let component: RiskRegisterManageComponent;
  let fixture: ComponentFixture<RiskRegisterManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RiskRegisterManageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RiskRegisterManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
