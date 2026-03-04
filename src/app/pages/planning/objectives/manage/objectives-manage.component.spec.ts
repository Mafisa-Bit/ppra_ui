import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjectivesManageComponent } from './objectives-manage.component';

describe('ObjectivesManageComponent', () => {
  let component: ObjectivesManageComponent;
  let fixture: ComponentFixture<ObjectivesManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectivesManageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ObjectivesManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
