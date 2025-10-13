import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Subject, takeUntil, filter } from 'rxjs';

import { ResumeDataService } from './services/resume-data.service';

interface NavigationItem {
  path: string;
  label: string;
  icon: string;
  completed?: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule,
    MatProgressBarModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'AI Resume Writer';
  currentRoute = '';
  private destroy$ = new Subject<void>();

  navigationItems: NavigationItem[] = [
    { path: '/personal-info', label: 'Personal Info', icon: 'person' },
    { path: '/work-experience', label: 'Work Experience', icon: 'work' },
    { path: '/skills', label: 'Skills', icon: 'psychology' },
    { path: '/preview', label: 'Preview & Export', icon: 'preview' }
  ];

  constructor(
    private router: Router,
    public resumeDataService: ResumeDataService
  ) {}

  ngOnInit(): void {
    // Track current route
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        this.currentRoute = event.url;
        this.updateNavigationStatus();
      });

    // Set initial route
    this.currentRoute = this.router.url;
    this.updateNavigationStatus();

    // Subscribe to data changes to update completion status
    this.resumeDataService.resumeData$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.updateNavigationStatus();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }

  isCurrentRoute(path: string): boolean {
    return this.currentRoute === path;
  }

  getCompletionPercentage(): number {
    const resumeData = this.resumeDataService.getCurrentResumeData();
    let completed = 0;
    const total = 4;

    // Check personal info
    if (resumeData.personalInfo.fullName && resumeData.personalInfo.email) {
      completed++;
    }

    // Check work experience
    if (resumeData.workExperience.length > 0) {
      completed++;
    }

    // Check skills
    if (resumeData.skills.length > 0) {
      completed++;
    }

    // Check if ready for generation
    if (this.resumeDataService.isResumeDataComplete()) {
      completed++;
    }

    return Math.round((completed / total) * 100);
  }

  private updateNavigationStatus(): void {
    const resumeData = this.resumeDataService.getCurrentResumeData();
    
    // Update completion status for each navigation item
    this.navigationItems.forEach(item => {
      switch (item.path) {
        case '/personal-info':
          item.completed = !!(resumeData.personalInfo.fullName && resumeData.personalInfo.email);
          break;
        case '/work-experience':
          item.completed = resumeData.workExperience.length > 0;
          break;
        case '/skills':
          item.completed = resumeData.skills.length > 0;
          break;
        case '/preview':
          item.completed = this.resumeDataService.isResumeDataComplete();
          break;
      }
    });
  }

  clearAllData(): void {
    if (confirm('Are you sure you want to clear all resume data? This action cannot be undone.')) {
      this.resumeDataService.clearAllData();
      this.router.navigate(['/personal-info']);
    }
  }
}
