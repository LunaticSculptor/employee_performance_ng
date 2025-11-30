// src/app/core/services/auto-logout.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject, interval, Subscription } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AutoLogoutService {
  private readonly INACTIVITY_TIME = 2 * 60 * 1000; // 10 minutes in milliseconds
  private readonly WARNING_TIME = 1 * 60 * 1000; // Show warning 1 minute before logout
  
  private countdownSubject = new BehaviorSubject<string>('10:00');
  public countdown$ = this.countdownSubject.asObservable();

  private warningSubject = new BehaviorSubject<boolean>(false);
  public warning$ = this.warningSubject.asObservable();

  private lastActivityTime: number = Date.now();
  private timerSubscription?: Subscription;
  private checkInterval?: Subscription;

  constructor(private authService: AuthService) {}

  startMonitoring(): void {
    this.resetTimer();
    this.setupActivityListeners();
    this.startCountdown();
  }

  stopMonitoring(): void {
    this.removeActivityListeners();
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
    if (this.checkInterval) {
      this.checkInterval.unsubscribe();
    }
  }

  resetTimer(): void {
    this.lastActivityTime = Date.now();
    this.warningSubject.next(false);
  }

  private startCountdown(): void {
    // Update countdown every second
    this.timerSubscription = interval(1000).subscribe(() => {
      const elapsed = Date.now() - this.lastActivityTime;
      const remaining = this.INACTIVITY_TIME - elapsed;

      if (remaining <= 0) {
        this.handleLogout();
        return;
      }

      // Show warning if less than WARNING_TIME remaining
      if (remaining <= this.WARNING_TIME) {
        this.warningSubject.next(true);
      }

      this.updateCountdown(remaining);
    });
  }

  private updateCountdown(milliseconds: number): void {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    const formattedTime = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    this.countdownSubject.next(formattedTime);
  }

  private handleLogout(): void {
    this.stopMonitoring();
    this.authService.logout();
    alert('You have been logged out due to inactivity.');
  }

  private setupActivityListeners(): void {
    // Listen for user activity
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, this.handleActivity, true);
    });
  }

  private removeActivityListeners(): void {
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.removeEventListener(event, this.handleActivity, true);
    });
  }

  private handleActivity = (): void => {
    this.resetTimer();
  }

  getTimeRemaining(): string {
    return this.countdownSubject.value;
  }

  extendSession(): void {
    this.resetTimer();
  }
}