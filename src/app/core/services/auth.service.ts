// src/app/core/services/auth.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { User, LoginRequest, LoginResponse, UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'https://api.example.com'; // Replace with actual API URL
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';
  private readonly REMEMBER_ME_KEY = 'remember_me';

  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(credentials: LoginRequest): Observable<LoginResponse> {
    // TEMPORARY MOCK - Remove when real API is available
    return new Observable<LoginResponse>(observer => {
      setTimeout(() => {
        let role = UserRole.EMPLOYEE;
        
        if (credentials.email === 'admin@company.com') {
          role = UserRole.ADMIN;
        } else if (credentials.email === 'hr@company.com') {
          role = UserRole.HR_MANAGER;
        }

        const response: LoginResponse = {
          user: {
            id: 1,
            email: credentials.email,
            role: role
          },
          token: 'mock-jwt-token-' + Date.now()
        };

        observer.next(response);
        observer.complete();
      }, 1000);
    }).pipe(
      tap(response => {
        this.setSession(response, credentials.rememberMe);
      })
    );

    // Real API call (use this when API is ready):
    // return this.http.post<LoginResponse>(`${this.API_URL}/auth/login`, {
    //   email: credentials.email,
    //   password: credentials.password
    // }).pipe(
    //   tap(response => {
    //     this.setSession(response, credentials.rememberMe);
    //   })
    // );
  }

  private setSession(authResult: LoginResponse, rememberMe: boolean): void {
    const storage = rememberMe ? localStorage : sessionStorage;
    
    storage.setItem(this.TOKEN_KEY, authResult.token);
    storage.setItem(this.USER_KEY, JSON.stringify(authResult.user));
    storage.setItem(this.REMEMBER_ME_KEY, rememberMe.toString());
    
    this.currentUserSubject.next(authResult.user);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.REMEMBER_ME_KEY);
    sessionStorage.removeItem(this.TOKEN_KEY);
    sessionStorage.removeItem(this.USER_KEY);
    sessionStorage.removeItem(this.REMEMBER_ME_KEY);
    
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY) || sessionStorage.getItem(this.TOKEN_KEY);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  private getUserFromStorage(): User | null {
    const userStr = localStorage.getItem(this.USER_KEY) || sessionStorage.getItem(this.USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  hasRole(roles: string[]): boolean {
    const user = this.getCurrentUser();
    return user ? roles.includes(user.role) : false;
  }

  isRememberMeEnabled(): boolean {
    return localStorage.getItem(this.REMEMBER_ME_KEY) === 'true';
  }
}