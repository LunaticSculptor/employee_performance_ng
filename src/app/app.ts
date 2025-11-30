// src/app/app.component.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { ThemeService } from './core/services/theme.service';
import { AuthService } from './core/services/auth.service';
import { AutoLogoutService } from './core/services/auto-logout.service';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Navbar],
  template: `
    <app-navbar *ngIf="showNavbar"></app-navbar>
    <router-outlet></router-outlet>
  `,
  styles: []
})
export class App implements OnInit, OnDestroy {
  title = 'employee-performance-management';
  showNavbar = false;
  private routerSubscription?: Subscription;

  constructor(
    private themeService: ThemeService,
    private authService: AuthService,
    private autoLogoutService: AutoLogoutService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialize theme
    this.themeService.setThemeMode(this.themeService.getCurrentTheme());

    // Monitor authentication and start/stop auto-logout
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.autoLogoutService.startMonitoring();
      } else {
        this.autoLogoutService.stopMonitoring();
      }
    });

    // Show/hide navbar based on route
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.showNavbar = !event.url.includes('/login');
    });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
}