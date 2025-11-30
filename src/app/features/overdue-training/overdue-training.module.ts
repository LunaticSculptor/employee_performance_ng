// src/app/features/overdue-training/overdue-training.module.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { OverdueTrainingRoutingModule } from './overdue-training-routing.module';
import { OverdueTrainingComponent } from './overdue-training.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DragDropModule,
    OverdueTrainingRoutingModule,
    OverdueTrainingComponent
  ]
})
export class OverdueTrainingModule { }