// src/app/core/services/theme.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ThemeMode = 'light' | 'dark' | 'auto';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'app_theme_mode';
  private readonly THEME_CLASS = 'dark-theme';
  
  private themeModeSubject = new BehaviorSubject<ThemeMode>(this.getStoredTheme());
  public themeMode$ = this.themeModeSubject.asObservable();

  private isDarkSubject = new BehaviorSubject<boolean>(false);
  public isDark$ = this.isDarkSubject.asObservable();

  private autoThemeInterval: any;

  constructor() {
    this.initializeTheme();
    this.setupSystemThemeListener();
  }

  private initializeTheme(): void {
    const mode = this.themeModeSubject.value;
    this.applyTheme(mode);
  }

  private getStoredTheme(): ThemeMode {
    const stored = localStorage.getItem(this.THEME_KEY);
    return (stored as ThemeMode) || 'auto';
  }

  setThemeMode(mode: ThemeMode): void {
    localStorage.setItem(this.THEME_KEY, mode);
    this.themeModeSubject.next(mode);
    this.applyTheme(mode);
  }

  toggleTheme(): void {
    const currentMode = this.themeModeSubject.value;
    const newMode: ThemeMode = currentMode === 'light' ? 'dark' : 'light';
    this.setThemeMode(newMode);
  }

  private applyTheme(mode: ThemeMode): void {
    // Clear any existing interval
    if (this.autoThemeInterval) {
      clearInterval(this.autoThemeInterval);
    }

    let shouldBeDark = false;

    switch (mode) {
      case 'dark':
        shouldBeDark = true;
        break;
      case 'light':
        shouldBeDark = false;
        break;
      case 'auto':
        shouldBeDark = this.shouldBeAutoDark();
        // Check every minute for time-based changes
        this.autoThemeInterval = setInterval(() => {
          const newDarkState = this.shouldBeAutoDark();
          if (newDarkState !== this.isDarkSubject.value) {
            this.updateDOMTheme(newDarkState);
          }
        }, 60000);
        break;
    }

    this.updateDOMTheme(shouldBeDark);
  }

  private shouldBeAutoDark(): boolean {
    // First check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return true;
    }

    // Then check time-based (6 AM to 6 PM = light, otherwise dark)
    const hour = new Date().getHours();
    return hour < 6 || hour >= 18;
  }

  private updateDOMTheme(isDark: boolean): void {
    if (isDark) {
      document.body.classList.add(this.THEME_CLASS);
    } else {
      document.body.classList.remove(this.THEME_CLASS);
    }
    this.isDarkSubject.next(isDark);
  }

  private setupSystemThemeListener(): void {
    if (window.matchMedia) {
      const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
      darkModeQuery.addEventListener('change', (e) => {
        if (this.themeModeSubject.value === 'auto') {
          this.applyTheme('auto');
        }
      });
    }
  }

  getCurrentTheme(): ThemeMode {
    return this.themeModeSubject.value;
  }

  isDarkMode(): boolean {
    return this.isDarkSubject.value;
  }

  ngOnDestroy(): void {
    if (this.autoThemeInterval) {
      clearInterval(this.autoThemeInterval);
    }
  }
}