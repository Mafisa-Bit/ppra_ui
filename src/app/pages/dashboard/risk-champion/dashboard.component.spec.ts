import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RiskChampionDashboardComponent } from './dashboard.component';

describe('RiskChampionDashboardComponent', () => {
  let component: RiskChampionDashboardComponent;
  let fixture: ComponentFixture<RiskChampionDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RiskChampionDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RiskChampionDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
