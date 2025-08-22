import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataViewPanelComponent } from './data-view-panel.component';

describe('DataViewPanelComponent', () => {
  let component: DataViewPanelComponent;
  let fixture: ComponentFixture<DataViewPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DataViewPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataViewPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
