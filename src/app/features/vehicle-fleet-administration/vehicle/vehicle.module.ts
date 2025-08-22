import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehicleComponent } from './page/vehicle.component';
import { RouterModule } from '@angular/router';
import { ConfirmationService } from 'primeng/api';

import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { PaginatorModule } from 'primeng/paginator';

import { VehicleFleetAdministrationModule } from '../shared/vehicle-fleet-administration.module';
import { Toolbar } from "primeng/toolbar";



@NgModule({
  declarations: [VehicleComponent],
  imports: [
    CommonModule,
    VehicleFleetAdministrationModule,
    RouterModule.forChild([{
            path: '',
            component: VehicleComponent
        }]),
    ConfirmDialog,
    Button,
    Toolbar,
    PaginatorModule
],
  providers: [
    ConfirmationService
  ]
})
export class VehicleModule { }
