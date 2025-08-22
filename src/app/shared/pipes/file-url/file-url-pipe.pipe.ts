import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fileUrl',
  pure: false,
  standalone: false
})
export class FileUrlPipePipe implements PipeTransform {

  transform(file: File): string {
    return URL.createObjectURL(file);
  }

}
