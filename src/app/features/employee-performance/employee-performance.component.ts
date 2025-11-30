// src/app/features/employee-performance/employee-performance.component.ts

import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Employee } from '../../core/models/user.model';
import { NestedDataPipe } from '../../shared/pipes/nested-data.pipes';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-employee-performance',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NestedDataPipe],
  templateUrl: './employee-performance.component.html',
  styleUrls: ['./employee-performance.component.css']
})
export class EmployeePerformanceComponent implements OnInit {
  filterForm!: FormGroup;
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  displayedEmployees: Employee[] = [];
  
  departments: string[] = [];
  isLoading = false;
  errorMessage = '';
  
  // Pagination
  currentPage = 1;
  pageSize = 10;
  totalPages = 0;
  
  // Infinite Scroll
  useInfiniteScroll = false;
  isLoadingMore = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadDepartments();
    this.loadEmployees();
    this.setupFilterListeners();
  }

  private initializeForm(): void {
    this.filterForm = this.fb.group({
      department: [''],
      minScore: [''],
      minAvgScore: ['']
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

  private loadDepartments(): void {
    this.apiService.getDepartments().subscribe({
      next: (departments) => {
        this.departments = departments;
      },
      error: (error) => {
        console.error('Error loading departments:', error);
      }
    });
  }

  private loadEmployees(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.apiService.getPerformanceReviews().subscribe({
      next: (response) => {
        this.employees = response.data;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Failed to load employee data';
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    const { department, minScore, minAvgScore } = this.filterForm.value;
    
    this.filteredEmployees = this.employees.filter(emp => {
      let match = true;

      if (department && emp.department?.name !== department) {
        match = false;
      }

      if (minScore && emp.performanceScore && emp.performanceScore < minScore) {
        match = false;
      }

      if (minAvgScore && emp.averageScore && emp.averageScore < minAvgScore) {
        match = false;
      }

      return match;
    });

    this.totalPages = Math.ceil(this.filteredEmployees.length / this.pageSize);
    this.currentPage = 1;
    this.updateDisplayedEmployees();
  }

  private updateDisplayedEmployees(): void {
    if (this.useInfiniteScroll) {
      const endIndex = this.currentPage * this.pageSize;
      this.displayedEmployees = this.filteredEmployees.slice(0, endIndex);
    } else {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.displayedEmployees = this.filteredEmployees.slice(startIndex, endIndex);
    }
  }

  // Pagination Methods
  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updateDisplayedEmployees();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }

  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  getPaginationRange(): number[] {
    const range: number[] = [];
    const maxVisible = 5;
    
    let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(this.totalPages, start + maxVisible - 1);
    
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    for (let i = start; i <= end; i++) {
      range.push(i);
    }
    
    return range;
  }

  // Infinite Scroll Methods
  toggleScrollMode(): void {
    this.useInfiniteScroll = !this.useInfiniteScroll;
    this.currentPage = 1;
    this.updateDisplayedEmployees();
  }

//   @HostListener('window:scroll', ['$event'])
  onScroll(): void {
    if (!this.useInfiniteScroll || this.isLoadingMore) return;

    const scrollPosition = window.pageYOffset + window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;

    if (scrollPosition >= pageHeight - 100) {
      this.loadMore();
    }
  }

  loadMore(): void {
    if (this.displayedEmployees.length >= this.filteredEmployees.length) {
      return;
    }

    this.isLoadingMore = true;
    
    setTimeout(() => {
      this.currentPage++;
      this.updateDisplayedEmployees();
      this.isLoadingMore = false;
    }, 500);
  }

  resetFilters(): void {
    this.filterForm.reset({
      department: '',
      minScore: '',
      minAvgScore: ''
    });
  }

  getPerformanceClass(score: number | undefined): string {
    if (!score) return '';
    if (score >= 9) return 'excellent';
    if (score >= 7) return 'good';
    if (score >= 5) return 'average';
    return 'poor';
  }
}