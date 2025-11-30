// src/app/features/submit-review/submit-review.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Employee } from '../../core/models/user.model';

@Component({
  selector: 'app-submit-review',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './submit-review.component.html',
  styleUrls: ['./submit-review.component.css']
})
export class SubmitReviewComponent implements OnInit {
  reviewForm!: FormGroup;
  employees: Employee[] = [];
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
    this.loadEmployees();
  }

  private initializeForm(): void {
    this.reviewForm = this.fb.group({
      employeeId: ['', Validators.required],
      score: ['', [
        Validators.required,
        Validators.min(1),
        Validators.max(10)
      ]]
    });
  }

  private loadEmployees(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.apiService.getEmployees().subscribe({
      next: (employees) => {
        this.employees = employees;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Failed to load employees';
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.reviewForm.invalid) {
      this.markFormGroupTouched(this.reviewForm);
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const { employeeId, score } = this.reviewForm.value;

    this.apiService.submitPerformanceReview({
      employeeId: parseInt(employeeId),
      score: parseFloat(score)
    }).subscribe({
      next: (response) => {
        this.successMessage = 'Performance review submitted successfully!';
        this.isSubmitting = false;
        this.reviewForm.reset();
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          this.successMessage = '';
        }, 5000);
      },
      error: (error) => {
        this.errorMessage = error.message || 'Failed to submit review';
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
    return this.reviewForm.get('employeeId');
  }

  get score() {
    return this.reviewForm.get('score');
  }

  getSelectedEmployeeName(): string {
    const selectedId = this.reviewForm.get('employeeId')?.value;
    if (!selectedId) return '';
    
    const employee = this.employees.find(emp => emp.id === parseInt(selectedId));
    return employee ? employee.name : '';
  }

  resetForm(): void {
    this.reviewForm.reset();
    this.errorMessage = '';
    this.successMessage = '';
  }
}