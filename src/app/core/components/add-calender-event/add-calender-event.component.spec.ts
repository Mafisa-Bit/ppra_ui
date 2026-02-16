import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCalenderEventComponent } from './add-calender-event.component';

describe('AddCalenderEventComponent', () => {
  let component: AddCalenderEventComponent;
  let fixture: ComponentFixture<AddCalenderEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddCalenderEventComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddCalenderEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
