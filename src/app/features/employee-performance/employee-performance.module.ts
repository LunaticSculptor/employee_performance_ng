// src/app/features/employee-performance/employee-performance.module.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { EmployeePerformanceRoutingModule } from './employee-performance-routing.module.tsemployee-performance-routing.module';
import { EmployeePerformanceComponent } from './employee-performance.component';
import { NestedDataPipe } from '../../shared/pipes/nested-data.pipes';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    EmployeePerformanceRoutingModule,
    EmployeePerformanceComponent,
    NestedDataPipe
  ]
})
export class EmployeePerformanceModule { }