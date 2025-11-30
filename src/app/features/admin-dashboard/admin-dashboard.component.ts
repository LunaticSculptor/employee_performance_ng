// src/app/features/admin-dashboard/admin-dashboard.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { DashboardStats, Employee, DepartmentStats, TrainingStatistics } from '../../core/models/user.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  dashboardForm!: FormGroup;
  dashboardData: DashboardStats | null = null;
  reportDate = new Date();
  
  isLoading = false;
  isGenerating = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadDashboard();
  }

  private initializeForm(): void {
    this.dashboardForm = this.fb.group({
      timeFrame: ['monthly'],
      includeTopPerformers: [true],
      includeDepartmentBreakdown: [true],
      includeTrainingStats: [true]
    });
  }

  loadDashboard(): void {
    this.generateReport();
  }

  generateReport(): void {
    this.isGenerating = true;
    this.errorMessage = '';

    const formValues = this.dashboardForm.value;

    this.apiService.getDashboardStats(
      formValues.timeFrame,
      {
        includeTopPerformers: formValues.includeTopPerformers,
        includeDepartmentBreakdown: formValues.includeDepartmentBreakdown,
        includeTrainingStats: formValues.includeTrainingStats
      }
    ).subscribe({
      next: (data) => {
        this.dashboardData = data;
        this.isGenerating = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Failed to load dashboard data';
        this.isGenerating = false;
      }
    });
  }

  getTimeFrameLabel(): string {
    const timeFrame = this.dashboardForm.get('timeFrame')?.value;
    switch (timeFrame) {
      case 'weekly': return 'This Week';
      case 'monthly': return 'This Month';
      case 'yearly': return 'This Year';
      default: return '';
    }
  }

  get includeTopPerformers(): boolean {
    return this.dashboardForm.get('includeTopPerformers')?.value;
  }

  get includeDepartmentBreakdown(): boolean {
    return this.dashboardForm.get('includeDepartmentBreakdown')?.value;
  }

  get includeTrainingStats(): boolean {
    return this.dashboardForm.get('includeTrainingStats')?.value;
  }

  getPerformanceClass(score: number): string {
    if (score >= 9) return 'excellent';
    if (score >= 7) return 'good';
    if (score >= 5) return 'average';
    return 'poor';
  }

  getCompletionPercentage(completed: number, total: number): number {
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  }

  exportReport(): void {
    if (!this.dashboardData) {
      alert('No data to export');
      return;
    }

    let reportContent = `Admin Dashboard Report - ${this.getTimeFrameLabel()}\n\n`;

    if (this.includeTopPerformers && this.dashboardData.topPerformers) {
      reportContent += 'TOP PERFORMERS\n';
      reportContent += 'Name,Email,Average Score\n';
      this.dashboardData.topPerformers.forEach(emp => {
        reportContent += `${emp.name},${emp.email},${emp.averageScore}\n`;
      });
      reportContent += '\n';
    }

    if (this.includeDepartmentBreakdown && this.dashboardData.departmentBreakdown) {
      reportContent += 'DEPARTMENT BREAKDOWN\n';
      reportContent += 'Department,Total Employees,Average Performance\n';
      this.dashboardData.departmentBreakdown.forEach(dept => {
        reportContent += `${dept.department},${dept.totalEmployees},${dept.averagePerformance}\n`;
      });
      reportContent += '\n';
    }

    if (this.includeTrainingStats && this.dashboardData.trainingStats) {
      reportContent += 'TRAINING STATISTICS\n';
      const stats = this.dashboardData.trainingStats;
      reportContent += `Total Sessions,${stats.totalSessions}\n`;
      reportContent += `Completed,${stats.completed}\n`;
      reportContent += `Pending,${stats.pending}\n`;
      reportContent += `Overdue,${stats.overdue}\n`;
    }

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `admin-dashboard-report-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}