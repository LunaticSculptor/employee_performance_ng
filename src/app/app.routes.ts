// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';
import { UserRole } from './core/models/user.model';

export const routes: Routes = [
  {
    path: 'login',
    loadChildren: () => import('./features/login/login.module').then(m => m.LoginModule)
  },
  {
    path: 'submit-review',
    loadChildren: () => import('./features/submit-review/submit-review.module').then(m => m.SubmitReviewModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: [UserRole.HR_MANAGER] }
  },
  {
    path: 'approve-bonus',
    loadChildren: () => import('./features/approve-bonus/approve-bonus.module').then(m => m.ApproveBonusModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: [UserRole.ADMIN] }
  },
  {
    path: 'performance',
    loadChildren: () => import('./features/employee-performance/employee-performance.module').then(m => m.EmployeePerformanceModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'overdue-training',
    loadChildren: () => import('./features/overdue-training/overdue-training.module').then(m => m.OverdueTrainingModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: [UserRole.ADMIN, UserRole.HR_MANAGER] }
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./features/admin-dashboard/admin-dashboard.module').then(m => m.AdminDashboardModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: [UserRole.ADMIN] }
  },
  {
    path: '',
    redirectTo: '/performance',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/performance'
  }
];