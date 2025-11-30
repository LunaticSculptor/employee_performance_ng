// src/app/features/submit-review/submit-review-routing.module.ts

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubmitReviewComponent } from './submit-review.component';

const routes: Routes = [
  {
    path: '',
    component: SubmitReviewComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SubmitReviewRoutingModule { }