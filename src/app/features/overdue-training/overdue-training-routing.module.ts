// src/app/features/overdue-training/overdue-training-routing.module.ts

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OverdueTrainingComponent } from './overdue-training.component';

const routes: Routes = [
  {
    path: '',
    component: OverdueTrainingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OverdueTrainingRoutingModule { }