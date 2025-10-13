import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { Subject, takeUntil } from 'rxjs';

import { ResumeDataService } from '../../services/resume-data.service';
import { AiResumeService } from '../../services/ai-resume.service';
import { PdfService } from '../../services/pdf.service';
import { ResumeData, GeneratedResume } from '../../models/resume.model';

@Component({
  selector: 'app-resume-preview',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './resume-preview.component.html',
  styleUrls: ['./resume-preview.component.scss']
})
export class ResumePreviewComponent implements OnInit, OnDestroy {
  resumeData: ResumeData | null = null;
  generatedResume: GeneratedResume | null = null;
  isGenerating = false;
  isDataComplete = false;
  private destroy$ = new Subject<void>();

  constructor(
    private resumeDataService: ResumeDataService,
    private aiResumeService: AiResumeService,
    private pdfService: PdfService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Subscribe to resume data changes
    this.resumeDataService.resumeData$
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.resumeData = data;
        this.isDataComplete = this.resumeDataService.isResumeDataComplete();
      });

    // Subscribe to generated resume changes
    this.resumeDataService.generatedResume$
      .pipe(takeUntil(this.destroy$))
      .subscribe(generatedResume => {
        this.generatedResume = generatedResume;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  generateResume(): void {
    if (!this.resumeData || !this.isDataComplete) {
      this.showMessage('Please complete the required fields before generating your resume.');
      return;
    }

    this.isGenerating = true;
    this.showMessage('AI is analyzing your information and generating your resume...', 'info');

    this.aiResumeService.generateResume(this.resumeData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (generatedResume) => {
          this.generatedResume = generatedResume;
          this.resumeDataService.setGeneratedResume(generatedResume);
          this.isGenerating = false;
          this.showMessage('Resume generated successfully! 🎉', 'success');
        },
        error: (error) => {
          console.error('Error generating resume:', error);
          this.isGenerating = false;
          this.showMessage('Failed to generate resume. Please try again.', 'error');
        }
      });
  }

  downloadPDF(): void {
    if (!this.generatedResume) {
      this.showMessage('Please generate your resume first before downloading.');
      return;
    }

    try {
      this.pdfService.generatePDF(this.generatedResume);
      this.showMessage('PDF downloaded successfully! 📄', 'success');
    } catch (error) {
      console.error('Error generating PDF:', error);
      this.showMessage('Failed to generate PDF. Please try again.', 'error');
    }
  }

  previewPDF(): void {
    if (!this.generatedResume) {
      this.showMessage('Please generate your resume first before previewing.');
      return;
    }

    try {
      this.pdfService.previewPDF(this.generatedResume);
      this.showMessage('Opening PDF preview in new tab...', 'info');
    } catch (error) {
      console.error('Error previewing PDF:', error);
      this.showMessage('Failed to preview PDF. Please try again.', 'error');
    }
  }

  regenerateResume(): void {
    this.generatedResume = null;
    // Clear the generated resume by passing null (we need to handle this in the service)
    this.generateResume();
  }

  getSkillLevelColor(level: string): string {
    const colors: { [key: string]: string } = {
      'Beginner': '#e74c3c',
      'Intermediate': '#f39c12',
      'Advanced': '#27ae60',
      'Expert': '#8e44ad'
    };
    return colors[level] || '#95a5a6';
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'short' 
    };
    return date.toLocaleDateString('en-US', options);
  }

  getCompletionStatus(): { completed: number; total: number; percentage: number } {
    if (!this.resumeData) {
      return { completed: 0, total: 4, percentage: 0 };
    }

    let completed = 0;
    const total = 4;

    // Check personal info
    if (this.resumeData.personalInfo.fullName && this.resumeData.personalInfo.email) {
      completed++;
    }

    // Check work experience
    if (this.resumeData.workExperience.length > 0) {
      completed++;
    }

    // Check skills
    if (this.resumeData.skills.length > 0) {
      completed++;
    }

    // Check if data is complete enough for generation
    if (this.isDataComplete) {
      completed++;
    }

    const percentage = Math.round((completed / total) * 100);
    return { completed, total, percentage };
  }

  getUniqueCategories(): string[] {
    if (!this.generatedResume) return [];
    const categories = [...new Set(this.generatedResume.data.skills.map(skill => skill.category))];
    return categories.sort();
  }

  getSkillsByCategory(category: string) {
    if (!this.generatedResume) return [];
    return this.generatedResume.data.skills.filter(skill => skill.category === category);
  }

  private showMessage(message: string, type: 'success' | 'error' | 'info' = 'info'): void {
    const config = {
      duration: type === 'info' ? 3000 : 4000,
      panelClass: [`snackbar-${type}`]
    };

    this.snackBar.open(message, 'Close', config);
  }
}