import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadViewerComponent } from './upload-viewer.component';

describe('UploadViewerComponent', () => {
  let component: UploadViewerComponent;
  let fixture: ComponentFixture<UploadViewerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UploadViewerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UploadViewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
