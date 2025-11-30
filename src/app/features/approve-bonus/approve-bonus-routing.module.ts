// src/app/features/approve-bonus/approve-bonus-routing.module.ts

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ApproveBonusComponent } from './approve-bonus.component';

const routes: Routes = [
  {
    path: '',
    component: ApproveBonusComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ApproveBonusRoutingModule { }