// src/app/features/submit-review/submit-review.module.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SubmitReviewRoutingModule } from './submit-review-routing.module';
import { SubmitReviewComponent } from './submit-review.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SubmitReviewRoutingModule,
    SubmitReviewComponent
  ]
})
export class SubmitReviewModule { }