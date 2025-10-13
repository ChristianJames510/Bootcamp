import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Subject, takeUntil, debounceTime } from 'rxjs';

import { ResumeDataService } from '../../services/resume-data.service';
import { PersonalInfo } from '../../models/resume.model';

@Component({
  selector: 'app-personal-info',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './personal-info.component.html',
  styleUrls: ['./personal-info.component.scss']
})
export class PersonalInfoComponent implements OnInit, OnDestroy {
  personalInfoForm: FormGroup;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private resumeDataService: ResumeDataService
  ) {
    this.personalInfoForm = this.createForm();
  }

  ngOnInit(): void {
    // Load existing data
    this.loadExistingData();

    // Auto-save on form changes with debounce
    this.personalInfoForm.valueChanges
      .pipe(
        debounceTime(500),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        if (this.personalInfoForm.valid) {
          this.savePersonalInfo();
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private createForm(): FormGroup {
    return this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\+]?[1-9][\d]{0,15}$/)]],
      address: ['', Validators.required],
      linkedIn: [''],
      website: [''],
      summary: ['', Validators.maxLength(500)]
    });
  }

  private loadExistingData(): void {
    const currentData = this.resumeDataService.getCurrentResumeData();
    if (currentData.personalInfo) {
      this.personalInfoForm.patchValue(currentData.personalInfo);
    }
  }

  savePersonalInfo(): void {
    if (this.personalInfoForm.valid) {
      const personalInfo: PersonalInfo = this.personalInfoForm.value;
      this.resumeDataService.updatePersonalInfo(personalInfo);
    }
  }

  clearForm(): void {
    this.personalInfoForm.reset();
    const emptyPersonalInfo: PersonalInfo = {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      linkedIn: '',
      website: '',
      summary: ''
    };
    this.resumeDataService.updatePersonalInfo(emptyPersonalInfo);
  }

  // Getter methods for form controls
  get fullName() { return this.personalInfoForm.get('fullName'); }
  get email() { return this.personalInfoForm.get('email'); }
  get phone() { return this.personalInfoForm.get('phone'); }
  get address() { return this.personalInfoForm.get('address'); }
  get linkedIn() { return this.personalInfoForm.get('linkedIn'); }
  get website() { return this.personalInfoForm.get('website'); }
  get summary() { return this.personalInfoForm.get('summary'); }
}