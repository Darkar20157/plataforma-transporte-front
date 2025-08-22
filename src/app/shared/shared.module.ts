import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ButtonChipComponent } from './components/button-chip/button-chip.component';
import { UploadViewerComponent } from './components/upload-viewer/upload-viewer.component';
import { FileUploadModule } from 'primeng/fileupload';
import { CapitalizePipe } from './pipes/capitalize/capitalize.pipe';
import { FileUrlPipePipe } from './pipes/file-url/file-url-pipe.pipe';
import { TimestampToDatePipe } from './pipes/timestamp/timestamp-to-date.pipe';
import { CategorySelectorComponent } from './components/category-selector/category-selector.component';
import { CustomFileUploadComponent } from './components/custom-file-upload/custom-file-upload.component';
import { DataViewPanelComponent } from './components/data-view-panel/data-view-panel.component';
import { LoadingComponent } from './components/loading/loading.component';

@NgModule({
  declarations: [
    ButtonChipComponent,
    UploadViewerComponent,
    CategorySelectorComponent,
    CustomFileUploadComponent,
    DataViewPanelComponent,
    CapitalizePipe,
    FileUrlPipePipe,
    TimestampToDatePipe,
    DataViewPanelComponent,
    LoadingComponent
  ],
  imports: [
    CommonModule,
    ButtonModule,
    FileUploadModule
  ],
  exports: [
    ButtonChipComponent,
    UploadViewerComponent,
    CategorySelectorComponent,
    CustomFileUploadComponent,
    DataViewPanelComponent,
    TimestampToDatePipe,
    LoadingComponent
  ]
})
export class SharedModule { }
