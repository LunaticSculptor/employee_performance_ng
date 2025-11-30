// src/app/core/services/api.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  Employee, 
  PerformanceReview, 
  BonusApproval, 
  TrainingSession, 
  DashboardStats 
} from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly API_URL = 'https://api.example.com'; // Replace with actual API URL

  constructor(private http: HttpClient) {}

  // Employee APIs
  // getEmployees(): Observable<Employee[]> {
  //   return this.http.get<Employee[]>(`${this.API_URL}/employees`);
  // }

  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.API_URL}/employees/${id}`);
  }

  // getEligibleEmployeesForBonus(): Observable<Employee[]> {
  //   return this.http.get<Employee[]>(`${this.API_URL}/employees/eligible-for-bonus`);
  // }

  // Performance Review APIs
  // submitPerformanceReview(review: PerformanceReview): Observable<any> {
  //   return this.http.post(`${this.API_URL}/reviews`, review);
  // }

  getPerformanceReviews(filters?: {
    department?: string;
    minScore?: number;
    minAvgScore?: number;
    page?: number;
    limit?: number;
  }): Observable<{ data: Employee[]; total: number; page: number }> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.department) params = params.set('department', filters.department);
      if (filters.minScore) params = params.set('minScore', filters.minScore.toString());
      if (filters.minAvgScore) params = params.set('minAvgScore', filters.minAvgScore.toString());
      if (filters.page) params = params.set('page', filters.page.toString());
      if (filters.limit) params = params.set('limit', filters.limit.toString());
    }

    return this.http.get<{ data: Employee[]; total: number; page: number }>(
      `${this.API_URL}/employees/performance`,
      { params }
    );
  }

  // Bonus APIs
  // approveBonus(bonus: BonusApproval): Observable<any> {
  //   return this.http.post(`${this.API_URL}/bonus/approve`, bonus);
  // }

  // Training APIs
  // getOverdueTraining(filters?: {
  //   startDate?: string;
  //   endDate?: string;
  //   trainingType?: string;
  // }): Observable<TrainingSession[]> {
  //   let params = new HttpParams();
    
  //   if (filters) {
  //     if (filters.startDate) params = params.set('startDate', filters.startDate);
  //     if (filters.endDate) params = params.set('endDate', filters.endDate);
  //     if (filters.trainingType) params = params.set('trainingType', filters.trainingType);
  //   }

  //   return this.http.get<TrainingSession[]>(
  //     `${this.API_URL}/training/overdue`,
  //     { params }
  //   );
  // }

  // Dashboard APIs
  // getDashboardStats(
  //   timeFrame: 'weekly' | 'monthly' | 'yearly',
  //   options?: {
  //     includeTopPerformers?: boolean;
  //     includeDepartmentBreakdown?: boolean;
  //     includeTrainingStats?: boolean;
  //   }
  // ): Observable<DashboardStats> {
  //   let params = new HttpParams().set('timeFrame', timeFrame);
    
  //   if (options) {
  //     if (options.includeTopPerformers) params = params.set('topPerformers', 'true');
  //     if (options.includeDepartmentBreakdown) params = params.set('departmentBreakdown', 'true');
  //     if (options.includeTrainingStats) params = params.set('trainingStats', 'true');
  //   }

  //   return this.http.get<DashboardStats>(
  //     `${this.API_URL}/admin/dashboard`,
  //     { params }
  //   );
  // }

  // Department APIs
  // getDepartments(): Observable<string[]> {
  //   return this.http.get<string[]>(`${this.API_URL}/departments`);
  // }

  // Training Type APIs
  // getTrainingTypes(): Observable<string[]> {
  //   return this.http.get<string[]>(`${this.API_URL}/training/types`);
  // }


  // Add these methods to api.service.ts for testing

  // Mock Employees
  getEmployees(): Observable<Employee[]> {
    return new Observable(observer => {
      setTimeout(() => {
        const mockEmployees: Employee[] = [
          {
            id: 1,
            name: 'Alice Johnson',
            email: 'alice@company.com',
            department: { id: 1, name: 'Engineering' },
            manager: { id: 10, name: 'Bob Manager', email: 'bob.m@company.com' },
            performanceScore: 9.2,
            averageScore: 8.8,
            reviewCount: 5
          },
          {
            id: 2,
            name: 'John Doe',
            email: 'john@company.com',
            department: { id: 2, name: 'Marketing' },
            manager: { id: 11, name: 'Sarah Lead', email: 'sarah@company.com' },
            performanceScore: 8.5,
            averageScore: 8.3,
            reviewCount: 4
          },
          {
            id: 3,
            name: 'Jane Smith',
            email: 'jane@company.com',
            department: { id: 1, name: 'Engineering' },
            manager: { id: 10, name: 'Bob Manager', email: 'bob.m@company.com' },
            performanceScore: 7.8,
            averageScore: 7.5,
            reviewCount: 3
          }
        ];
        observer.next(mockEmployees);
        observer.complete();
      }, 500);
    });
  }

  // Mock Eligible Employees for Bonus
  getEligibleEmployeesForBonus(): Observable<Employee[]> {
    return new Observable(observer => {
      setTimeout(() => {
        observer.next([
          {
            id: 1,
            name: 'Alice Johnson',
            email: 'alice@company.com',
            department: { id: 1, name: 'Engineering' },
            manager: { id: 10, name: 'Bob Manager', email: 'bob.m@company.com' },
            averageScore: 8.8,
            reviewCount: 5
          },
          {
            id: 3,
            name: 'Jane Smith',
            email: 'jane@company.com',
            department: { id: 1, name: 'Engineering' },
            manager: { id: 10, name: 'Bob Manager', email: 'bob.m@company.com' },
            averageScore: 7.5,
            reviewCount: 3
          }
        ]);
        observer.complete();
      }, 500);
    });
  }

  // Mock Departments
  getDepartments(): Observable<string[]> {
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(['Engineering', 'Marketing', 'Sales', 'HR']);
        observer.complete();
      }, 300);
    });
  }

  // Mock Training Types
  getTrainingTypes(): Observable<string[]> {
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(['Cybersecurity', 'Leadership', 'Technical Skills', 'Communication']);
        observer.complete();
      }, 300);
    });
  }

  // Mock Overdue Training
  getOverdueTraining(): Observable<TrainingSession[]> {
    return new Observable(observer => {
      setTimeout(() => {
        observer.next([
          {
            id: 1,
            employeeName: 'Bob Smith',
            trainingType: 'Cybersecurity',
            dueDate: new Date('2024-02-15'),
            status: 'overdue'
          },
          {
            id: 2,
            employeeName: 'Alice Johnson',
            trainingType: 'Leadership',
            dueDate: new Date('2024-01-30'),
            status: 'overdue'
          }
        ]);
        observer.complete();
      }, 500);
    });
  }

  // Mock Dashboard Stats
  getDashboardStats(
    timeFrame: 'weekly' | 'monthly' | 'yearly',
    options?: any
  ): Observable<DashboardStats> {
    return new Observable(observer => {
      setTimeout(() => {
        const stats: DashboardStats = {
          timeFrame,
          topPerformers: options?.includeTopPerformers ? [
            {
              id: 1,
              name: 'Alice Johnson',
              email: 'alice@company.com',
              department: { id: 1, name: 'Engineering' },
              manager: { id: 10, name: 'Bob Manager', email: 'bob.m@company.com' },
              averageScore: 9.2
            },
            {
              id: 2,
              name: 'John Doe',
              email: 'john@company.com',
              department: { id: 2, name: 'Marketing' },
              manager: { id: 11, name: 'Sarah Lead', email: 'sarah@company.com' },
              averageScore: 8.5
            }
          ] : undefined,
          departmentBreakdown: options?.includeDepartmentBreakdown ? [
            { department: 'Engineering', totalEmployees: 50, averagePerformance: 8.5 },
            { department: 'Marketing', totalEmployees: 30, averagePerformance: 7.9 }
          ] : undefined,
          trainingStats: options?.includeTrainingStats ? {
            totalSessions: 50,
            completed: 40,
            pending: 5,
            overdue: 5
          } : undefined
        };
        observer.next(stats);
        observer.complete();
      }, 800);
    });
  }

  // Mock Submit Review
  submitPerformanceReview(review: PerformanceReview): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        observer.next({ success: true, message: 'Review submitted' });
        observer.complete();
      }, 1000);
    });
  }

  // Mock Approve Bonus
  approveBonus(bonus: BonusApproval): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        observer.next({ success: true, message: 'Bonus approved' });
        observer.complete();
      }, 1000);
    });
  }
}