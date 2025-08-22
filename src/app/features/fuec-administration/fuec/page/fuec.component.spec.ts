import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FuecComponent } from './fuec.component';

describe('FuecComponent', () => {
  let component: FuecComponent;
  let fixture: ComponentFixture<FuecComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FuecComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FuecComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
