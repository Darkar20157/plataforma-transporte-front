import { Component, EventEmitter, inject, Input, Output, Signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { environment } from '../../../../../../../environment';

@Component({
  selector: 'app-dialog-view',
  standalone: false,
  templateUrl: './dialog-view.component.html',
  styleUrl: './dialog-view.component.scss'
})
export class DialogViewComponent {

  pathFile: string = environment.pathFile;

  @Input({ required: true }) dataToView!: Signal<any>;

  get data(): any {
    return this.dataToView();
  }

  @Input({ required: true })
  dataView: any[] = [];

  @Input({ required: true })
  type!: string;

  @Input({ required: true })
  pathAvatar!: Signal<string>;

  get path(): string {
    return this.pathAvatar();
  }


  visible: boolean = false;


  constructor(
    private fb: FormBuilder,
  ) {
  }

  getFullName(): string {
    const { first_name, second_name, last_name, second_last_name, business_name } = this.data ?? {};

    const fullName = [first_name, second_name, last_name, second_last_name]
      .filter(Boolean)
      .join(' ')
      .trim();

    if (fullName) return fullName;
    if (business_name) return business_name.trim();
    return '+';
  }

  getIconClass(field: string): string {
    const iconMap: { [key: string]: string } = {
      username: 'pi pi-user',
      role: 'pi pi-briefcase',
      password: 'pi pi-lock',
      type_document: 'pi pi-id-card',
      document_nro: 'pi pi-hashtag',
      verification_digit: 'pi pi-hashtag',
      first_name: 'pi pi-user',
      second_name: 'pi pi-user-plus',
      last_name: 'pi pi-user-edit',
      second_last_name: 'pi pi-user-edit',
      address: 'pi pi-map-marker',
      email: 'pi pi-envelope',
      category_sector: 'pi pi-sitemap',
      phone: 'pi pi-phone',
      business_name: 'pi pi-briefcase',
    };

    return iconMap[field];
  }


  open() {
    this.visible = true;
  }

  isMobile(): boolean {
    return window.innerWidth <= 768;
  }

  closeDialog() {
    this.visible = false;
  }
}
