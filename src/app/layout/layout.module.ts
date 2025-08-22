import { NgModule } from '@angular/core';
import { CommonModule} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import { DropdownModule } from 'primeng/dropdown';
import { DividerModule } from 'primeng/divider';
import { AvatarModule } from 'primeng/avatar';

import { MainLayoutComponent } from './main-layout/main-layout.component';
import { NavbarComponent } from './navbar/navbar.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ThemeService } from '../core/services/theme.service';
import { SidebarService } from '../core/services/sidebar.service';


@NgModule({
  declarations: [
    MainLayoutComponent,
    NavbarComponent,
    SidebarComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    DrawerModule,
    DropdownModule,
    DividerModule,
    AvatarModule,
    RouterModule,
  ],
  exports: [
    MainLayoutComponent,
    NavbarComponent,
    SidebarComponent
  ],
  providers: [ThemeService, SidebarService],
})
export class LayoutModule { }