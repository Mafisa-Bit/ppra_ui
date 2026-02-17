import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncidentsManageComponent } from './incidents-manage.component';

describe('IncidentsManageComponent', () => {
  let component: IncidentsManageComponent;
  let fixture: ComponentFixture<IncidentsManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncidentsManageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IncidentsManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
