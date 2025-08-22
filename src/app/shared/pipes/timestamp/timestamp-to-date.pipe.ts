import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timestampToDate',
  standalone: false
})
export class TimestampToDatePipe implements PipeTransform {

  transform(value: Date | number, format: string = 'shortDate'): any {
    const date = new Date(+value);
    return date;
  }

}
