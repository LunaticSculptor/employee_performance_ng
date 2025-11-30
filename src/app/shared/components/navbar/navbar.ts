// src/app/shared/components/navbar/navbar.component.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AutoLogoutService } from '../../../core/services/auto-logout.service';
import { ThemeService } from '../../../core/services/theme.service';
import { User, UserRole } from '../../../core/models/user.model';
import { Subscription } from 'rxjs';

interface NavLink {
  path: string;
  label: string;
  roles: UserRole[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar implements OnInit, OnDestroy {
  currentUser: User | null = null;
  countdown = '10:00';
  showWarning = false;
  
  private subscriptions = new Subscription();

  navLinks: NavLink[] = [
    { path: '/performance', label: 'Performance', roles: [UserRole.ADMIN, UserRole.HR_MANAGER, UserRole.EMPLOYEE] },
    { path: '/submit-review', label: 'Submit Review', roles: [UserRole.HR_MANAGER] },
    { path: '/approve-bonus', label: 'Approve Bonus', roles: [UserRole.ADMIN] },
    { path: '/overdue-training', label: 'Training Report', roles: [UserRole.ADMIN, UserRole.HR_MANAGER] },
    { path: '/dashboard', label: 'Dashboard', roles: [UserRole.ADMIN] }
  ];

  constructor(
    private authService: AuthService,
    private autoLogoutService: AutoLogoutService,
    private themeService: ThemeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Subscribe to current user
    this.subscriptions.add(
      this.authService.currentUser$.subscribe(user => {
        this.currentUser = user;
      })
    );

    // Subscribe to countdown timer
    this.subscriptions.add(
      this.autoLogoutService.countdown$.subscribe(time => {
        this.countdown = time;
      })
    );

    // Subscribe to warning
    this.subscriptions.add(
      this.autoLogoutService.warning$.subscribe(warning => {
        this.showWarning = warning;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  getVisibleLinks(): NavLink[] {
    if (!this.currentUser) {
      return [];
    }
    return this.navLinks.filter(link => 
      link.roles.includes(this.currentUser!.role)
    );
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }

  logout(): void {
    if (confirm('Are you sure you want to logout?')) {
      this.authService.logout();
    }
  }

  extendSession(): void {
    this.autoLogoutService.extendSession();
  }

  getUserEmail(): string {
    return this.currentUser?.email || '';
  }

  getUserRole(): string {
    return this.currentUser?.role || '';
  }
}