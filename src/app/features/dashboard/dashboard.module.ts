import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms'; 

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { SharedModule } from '../../shared/modules/shared.module';
import { EmployeeFormComponent } from './employee-form/employee-form.component';
import { SettingsModule } from '../settings/settings.module';

@NgModule({
  declarations: [
    DashboardComponent,
    EmployeeFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DashboardRoutingModule,
    SharedModule,
    SettingsModule
  ]
})
export class DashboardModule { }
