import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-upload-viewer',
  standalone: false,
  templateUrl: './upload-viewer.component.html',
  styleUrl: './upload-viewer.component.scss'
})
export class UploadViewerComponent {
  @Input() accept = '.pdf,.jpg,.png';
  @Output() fileSelected = new EventEmitter<File>();

  isHovering = false;
  selectedFile?: File;

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isHovering = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isHovering = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isHovering = false;
    if (event.dataTransfer?.files?.length) {
      const file = event.dataTransfer.files[0];
      this.selectedFile = file;
      this.fileSelected.emit(file);
    }
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.fileSelected.emit(this.selectedFile);
    }
  }

  openPreview() {
    if (!this.selectedFile) return;

    const fileURL = URL.createObjectURL(this.selectedFile);
    window.open(fileURL, '_blank');
  }
}
