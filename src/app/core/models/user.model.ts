// src/app/core/models/user.model.ts

export interface User {
  id: number;
  email: string;
  role: UserRole;
  token?: string;
}

export enum UserRole {
  ADMIN = 'ADMIN',
  HR_MANAGER = 'HR_MANAGER',
  EMPLOYEE = 'EMPLOYEE'
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: Department;
  manager: Manager;
  performanceScore?: number;
  averageScore?: number;
  reviewCount?: number;
}

export interface Department {
  id: number;
  name: string;
}

export interface Manager {
  id: number;
  name: string;
  email: string;
}

export interface PerformanceReview {
  employeeId: number;
  score: number;
  reviewDate?: Date;
}

export interface BonusApproval {
  employeeId: number;
  bonusAmount: number;
}

export interface TrainingSession {
  id: number;
  employeeName: string;
  trainingType: string;
  dueDate: Date;
  status: 'pending' | 'completed' | 'overdue';
}

export interface DashboardStats {
  timeFrame: 'weekly' | 'monthly' | 'yearly';
  topPerformers?: Employee[];
  departmentBreakdown?: DepartmentStats[];
  trainingStats?: TrainingStatistics;
}

export interface DepartmentStats {
  department: string;
  totalEmployees: number;
  averagePerformance: number;
}

export interface TrainingStatistics {
  totalSessions: number;
  completed: number;
  pending: number;
  overdue: number;
}