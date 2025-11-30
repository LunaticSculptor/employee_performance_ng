// src/app/features/approve-bonus/approve-bonus.module.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ApproveBonusRoutingModule } from './approve-bonus-routing.module';
import { ApproveBonusComponent } from './approve-bonus.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ApproveBonusRoutingModule,
    ApproveBonusComponent
  ]
})
export class ApproveBonusModule { }