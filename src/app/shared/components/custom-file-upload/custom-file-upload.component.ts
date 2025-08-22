import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-custom-file-upload',
  standalone: false,
  templateUrl: './custom-file-upload.component.html',
  styleUrl: './custom-file-upload.component.scss'
})
export class CustomFileUploadComponent {

  @Input() buttonDisabled: boolean = false;

  @Output() fileSelected = new EventEmitter<File>();

  uploadProgress = 0;
  isUploading = false;
  fileName: string | null = null;
  errorMessage: string | null = null;

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    // Validar tipo
    const allowedTypes = ['application/pdf', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      this.errorMessage = 'Solo se permiten archivos PDF o WEBP.';
      this.resetInput(event.target);
      return;
    }

    this.errorMessage = null;
    this.isUploading = true;
    this.fileName = file.name;

    this.fileSelected.emit(file);
    this.simulateUpload();
  }

  private resetInput(input: HTMLInputElement) {
    input.value = '';
  }

  simulateUpload() {
    const interval = setInterval(() => {
      if (this.uploadProgress < 100) {
        this.uploadProgress += 10;
      } else {
        clearInterval(interval);
        this.isUploading = false;
      }
    }, 300);
  }
}
