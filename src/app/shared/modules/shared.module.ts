
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeCardComponent } from '../components/employee-card/employee-card.component';
import { PerfChartComponent } from '../components/perf-chart/perf-chart.component';

@NgModule({
  declarations: [
    EmployeeCardComponent,
    PerfChartComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    EmployeeCardComponent,
    PerfChartComponent
  ]
})
export class SharedModule { }
