import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { Subject, takeUntil } from 'rxjs';

import { ResumeDataService } from '../../services/resume-data.service';
import { WorkExperience } from '../../models/resume.model';

@Component({
  selector: 'app-work-experience',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatExpansionModule,
    MatChipsModule
  ],
  templateUrl: './work-experience.component.html',
  styleUrls: ['./work-experience.component.scss']
})
export class WorkExperienceComponent implements OnInit, OnDestroy {
  workExperienceForm: FormGroup;
  workExperiences: WorkExperience[] = [];
  editingIndex: number = -1;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private resumeDataService: ResumeDataService
  ) {
    this.workExperienceForm = this.createForm();
  }

  ngOnInit(): void {
    this.loadExistingData();
    
    // Subscribe to resume data changes
    this.resumeDataService.resumeData$
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.workExperiences = data.workExperience;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private createForm(): FormGroup {
    return this.fb.group({
      jobTitle: ['', [Validators.required, Validators.minLength(2)]],
      company: ['', [Validators.required, Validators.minLength(2)]],
      location: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: [''],
      isCurrentJob: [false],
      description: ['', [Validators.required, Validators.minLength(10)]],
      achievements: this.fb.array([])
    });
  }

  private loadExistingData(): void {
    const currentData = this.resumeDataService.getCurrentResumeData();
    this.workExperiences = currentData.workExperience;
  }

  get achievements(): FormArray {
    return this.workExperienceForm.get('achievements') as FormArray;
  }

  addAchievement(): void {
    this.achievements.push(this.fb.control('', Validators.required));
  }

  removeAchievement(index: number): void {
    this.achievements.removeAt(index);
  }

  onCurrentJobChange(): void {
    const isCurrentJob = this.workExperienceForm.get('isCurrentJob')?.value;
    const endDateControl = this.workExperienceForm.get('endDate');
    
    if (isCurrentJob) {
      endDateControl?.setValue('');
      endDateControl?.disable();
    } else {
      endDateControl?.enable();
      endDateControl?.setValidators([Validators.required]);
    }
    endDateControl?.updateValueAndValidity();
  }

  addWorkExperience(): void {
    if (this.workExperienceForm.valid) {
      const formValue = this.workExperienceForm.value;
      const workExperience: Omit<WorkExperience, 'id'> = {
        jobTitle: formValue.jobTitle,
        company: formValue.company,
        location: formValue.location,
        startDate: this.formatDate(formValue.startDate),
        endDate: formValue.endDate ? this.formatDate(formValue.endDate) : undefined,
        isCurrentJob: formValue.isCurrentJob,
        description: formValue.description,
        achievements: formValue.achievements.filter((achievement: string) => achievement.trim() !== '')
      };

      if (this.editingIndex >= 0) {
        // Update existing experience
        const existingId = this.workExperiences[this.editingIndex].id;
        this.resumeDataService.updateWorkExperience({ ...workExperience, id: existingId });
        this.editingIndex = -1;
      } else {
        // Add new experience
        this.resumeDataService.addWorkExperience(workExperience);
      }

      this.resetForm();
    }
  }

  editWorkExperience(index: number): void {
    const experience = this.workExperiences[index];
    this.editingIndex = index;
    
    // Clear achievements array
    while (this.achievements.length !== 0) {
      this.achievements.removeAt(0);
    }
    
    // Add achievements
    experience.achievements.forEach(achievement => {
      this.achievements.push(this.fb.control(achievement, Validators.required));
    });

    this.workExperienceForm.patchValue({
      jobTitle: experience.jobTitle,
      company: experience.company,
      location: experience.location,
      startDate: new Date(experience.startDate),
      endDate: experience.endDate ? new Date(experience.endDate) : '',
      isCurrentJob: experience.isCurrentJob,
      description: experience.description
    });

    this.onCurrentJobChange();
  }

  deleteWorkExperience(index: number): void {
    const experience = this.workExperiences[index];
    this.resumeDataService.removeWorkExperience(experience.id);
    
    // Reset form if we were editing this experience
    if (this.editingIndex === index) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.workExperienceForm.reset();
    this.editingIndex = -1;
    
    // Clear achievements array
    while (this.achievements.length !== 0) {
      this.achievements.removeAt(0);
    }
    
    // Reset form state
    this.workExperienceForm.get('isCurrentJob')?.setValue(false);
    this.workExperienceForm.get('endDate')?.enable();
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  // Getter methods for form validation
  get jobTitle() { return this.workExperienceForm.get('jobTitle'); }
  get company() { return this.workExperienceForm.get('company'); }
  get location() { return this.workExperienceForm.get('location'); }
  get startDate() { return this.workExperienceForm.get('startDate'); }
  get endDate() { return this.workExperienceForm.get('endDate'); }
  get isCurrentJob() { return this.workExperienceForm.get('isCurrentJob'); }
  get description() { return this.workExperienceForm.get('description'); }
}