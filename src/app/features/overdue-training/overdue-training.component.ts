// src/app/features/overdue-training/overdue-training.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CdkDragDrop, moveItemInArray, DragDropModule } from '@angular/cdk/drag-drop';
import { ApiService } from '../../core/services/api.service';
import { TrainingSession } from '../../core/models/user.model';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-overdue-training',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DragDropModule],
  templateUrl: './overdue-training.component.html',
  styleUrls: ['./overdue-training.component.css']
})
export class OverdueTrainingComponent implements OnInit {
  filterForm!: FormGroup;
  allTrainingSessions: TrainingSession[] = [];
  filteredSessions: TrainingSession[] = [];
  trainingTypes: string[] = [];
  
  isLoading = false;
  errorMessage = '';
  isDraggingEnabled = true;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadTrainingTypes();
    this.loadTrainingSessions();
    this.setupFilterListeners();
  }

  private initializeForm(): void {
    this.filterForm = this.fb.group({
      startDate: [''],
      endDate: [''],
      trainingType: ['']
    });
  }

  private setupFilterListeners(): void {
    this.filterForm.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.applyFilters();
    });
  }

  private loadTrainingTypes(): void {
    this.apiService.getTrainingTypes().subscribe({
      next: (types) => {
        this.trainingTypes = types;
      },
      error: (error) => {
        console.error('Error loading training types:', error);
      }
    });
  }

  private loadTrainingSessions(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.apiService.getOverdueTraining().subscribe({
      next: (sessions) => {
        this.allTrainingSessions = sessions;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Failed to load training sessions';
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    const { startDate, endDate, trainingType } = this.filterForm.value;
    
    this.filteredSessions = this.allTrainingSessions.filter(session => {
      let match = true;

      // Filter by start date
      if (startDate) {
        const sessionDate = new Date(session.dueDate);
        const filterStartDate = new Date(startDate);
        if (sessionDate < filterStartDate) {
          match = false;
        }
      }

      // Filter by end date
      if (endDate) {
        const sessionDate = new Date(session.dueDate);
        const filterEndDate = new Date(endDate);
        if (sessionDate > filterEndDate) {
          match = false;
        }
      }

      // Filter by training type
      if (trainingType && session.trainingType !== trainingType) {
        match = false;
      }

      return match;
    });
  }

  resetFilters(): void {
    this.filterForm.reset({
      startDate: '',
      endDate: '',
      trainingType: ''
    });
  }

  // Drag and Drop functionality
  onDrop(event: CdkDragDrop<TrainingSession[]>): void {
    if (!this.isDraggingEnabled) return;
    
    moveItemInArray(
      this.filteredSessions,
      event.previousIndex,
      event.currentIndex
    );
  }

  toggleDragging(): void {
    this.isDraggingEnabled = !this.isDraggingEnabled;
  }

  // Export functionality
  exportToCSV(): void {
    if (this.filteredSessions.length === 0) {
      alert('No data to export');
      return;
    }

    const headers = ['Employee Name', 'Training Type', 'Due Date', 'Status'];
    const rows = this.filteredSessions.map(session => [
      session.employeeName,
      session.trainingType,
      this.formatDate(session.dueDate),
      session.status
    ]);

    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `overdue-training-report-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'overdue':
        return 'status-overdue';
      case 'pending':
        return 'status-pending';
      case 'completed':
        return 'status-completed';
      default:
        return '';
    }
  }

  getDaysOverdue(dueDate: Date): number {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = today.getTime() - due.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }
}