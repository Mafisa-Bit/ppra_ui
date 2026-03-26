import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReasonForEditComponent } from './reason-for-edit.component';

describe('ReasonForEditComponent', () => {
  let component: ReasonForEditComponent;
  let fixture: ComponentFixture<ReasonForEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReasonForEditComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ReasonForEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
