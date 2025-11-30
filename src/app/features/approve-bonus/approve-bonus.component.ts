// src/app/features/approve-bonus/approve-bonus.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Employee } from '../../core/models/user.model';

@Component({
  selector: 'app-approve-bonus',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './approve-bonus.component.html',
  styleUrls: ['./approve-bonus.component.css']
})
export class ApproveBonusComponent implements OnInit {
  bonusForm!: FormGroup;
  eligibleEmployees: Employee[] = [];
  isLoading = false;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadEligibleEmployees();
  }

  private initializeForm(): void {
    this.bonusForm = this.fb.group({
      employeeId: ['', Validators.required],
      bonusAmount: ['', [
        Validators.required,
        Validators.min(100)
      ]]
    });
  }

  private loadEligibleEmployees(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.apiService.getEligibleEmployeesForBonus().subscribe({
      next: (employees) => {
        this.eligibleEmployees = employees;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Failed to load eligible employees';
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.bonusForm.invalid) {
      this.markFormGroupTouched(this.bonusForm);
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const { employeeId, bonusAmount } = this.bonusForm.value;

    this.apiService.approveBonus({
      employeeId: parseInt(employeeId),
      bonusAmount: parseFloat(bonusAmount)
    }).subscribe({
      next: (response) => {
        this.successMessage = `Bonus of $${bonusAmount} approved successfully!`;
        this.isSubmitting = false;
        this.bonusForm.reset();
        
        // Reload eligible employees
        this.loadEligibleEmployees();
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          this.successMessage = '';
        }, 5000);
      },
      error: (error) => {
        this.errorMessage = error.message || 'Failed to approve bonus';
        this.isSubmitting = false;
      }
    });
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  get employeeId() {
    return this.bonusForm.get('employeeId');
  }

  get bonusAmount() {
    return this.bonusForm.get('bonusAmount');
  }

  getSelectedEmployee(): Employee | undefined {
    const selectedId = this.bonusForm.get('employeeId')?.value;
    if (!selectedId) return undefined;
    
    return this.eligibleEmployees.find(emp => emp.id === parseInt(selectedId));
  }

  resetForm(): void {
    this.bonusForm.reset();
    this.errorMessage = '';
    this.successMessage = '';
  }
}