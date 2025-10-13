import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { Subject, takeUntil, startWith, map } from 'rxjs';

import { ResumeDataService } from '../../services/resume-data.service';
import { Skill } from '../../models/resume.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatChipsModule,
    MatAutocompleteModule
  ],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent implements OnInit, OnDestroy {
  skillForm: FormGroup;
  skills: Skill[] = [];
  editingIndex: number = -1;
  private destroy$ = new Subject<void>();

  // Predefined skill categories and levels
  skillCategories = ['Technical', 'Soft', 'Language', 'Other'];
  skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

  // Common skills for autocomplete
  commonSkills = [
    // Technical Skills
    'JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'C++', 'PHP', 'Ruby', 'Go', 'Rust',
    'React', 'Angular', 'Vue.js', 'Node.js', 'Express.js', 'Django', 'Flask', 'Spring Boot',
    'HTML', 'CSS', 'SCSS', 'Bootstrap', 'Tailwind CSS', 'Material Design',
    'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'AWS', 'Azure', 'Google Cloud',
    'Docker', 'Kubernetes', 'Jenkins', 'Git', 'GitHub', 'GitLab', 'JIRA', 'Confluence',
    'REST APIs', 'GraphQL', 'Microservices', 'DevOps', 'CI/CD', 'Testing', 'Jest', 'Cypress',
    
    // Soft Skills
    'Leadership', 'Communication', 'Team Management', 'Project Management', 'Problem Solving',
    'Critical Thinking', 'Time Management', 'Adaptability', 'Creativity', 'Collaboration',
    'Public Speaking', 'Negotiation', 'Mentoring', 'Strategic Planning', 'Decision Making',
    
    // Languages
    'English', 'Spanish', 'French', 'German', 'Chinese', 'Japanese', 'Korean', 'Portuguese',
    'Italian', 'Russian', 'Arabic', 'Hindi', 'Dutch', 'Swedish', 'Norwegian'
  ];

  filteredSkills: string[] = [];

  constructor(
    private fb: FormBuilder,
    private resumeDataService: ResumeDataService
  ) {
    this.skillForm = this.createForm();
  }

  ngOnInit(): void {
    this.loadExistingData();
    this.setupSkillAutocomplete();
    
    // Subscribe to resume data changes
    this.resumeDataService.resumeData$
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.skills = data.skills;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      level: ['', Validators.required],
      category: ['', Validators.required]
    });
  }

  private loadExistingData(): void {
    const currentData = this.resumeDataService.getCurrentResumeData();
    this.skills = currentData.skills;
  }

  private setupSkillAutocomplete(): void {
    this.skillForm.get('name')?.valueChanges
      .pipe(
        startWith(''),
        map(value => this.filterSkills(value || '')),
        takeUntil(this.destroy$)
      )
      .subscribe(filtered => {
        this.filteredSkills = filtered;
      });
  }

  private filterSkills(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.commonSkills.filter(skill => 
      skill.toLowerCase().includes(filterValue) &&
      !this.skills.some(existingSkill => existingSkill.name.toLowerCase() === skill.toLowerCase())
    );
  }

  addSkill(): void {
    if (this.skillForm.valid) {
      const formValue = this.skillForm.value;
      const skill: Omit<Skill, 'id'> = {
        name: formValue.name.trim(),
        level: formValue.level,
        category: formValue.category
      };

      // Check if skill already exists (case-insensitive)
      const existingSkill = this.skills.find(s => 
        s.name.toLowerCase() === skill.name.toLowerCase()
      );

      if (existingSkill && this.editingIndex === -1) {
        // Skill already exists, don't add duplicate
        return;
      }

      if (this.editingIndex >= 0) {
        // Update existing skill
        const existingId = this.skills[this.editingIndex].id;
        this.resumeDataService.updateSkill({ ...skill, id: existingId });
        this.editingIndex = -1;
      } else {
        // Add new skill
        this.resumeDataService.addSkill(skill);
      }

      this.resetForm();
    }
  }

  editSkill(index: number): void {
    const skill = this.skills[index];
    this.editingIndex = index;
    
    this.skillForm.patchValue({
      name: skill.name,
      level: skill.level,
      category: skill.category
    });
  }

  deleteSkill(index: number): void {
    const skill = this.skills[index];
    this.resumeDataService.removeSkill(skill.id);
    
    // Reset form if we were editing this skill
    if (this.editingIndex === index) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.skillForm.reset();
    this.editingIndex = -1;
  }

  getSkillsByCategory(category: string): Skill[] {
    return this.skills.filter(skill => skill.category === category);
  }

  getAllCategories(): string[] {
    const categories = [...new Set(this.skills.map(skill => skill.category))];
    return categories.sort();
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

  // Quick add predefined skills
  addPredefinedSkill(skillName: string): void {
    // Suggest category based on skill name
    const suggestedCategory = this.suggestCategory(skillName);
    
    this.skillForm.patchValue({
      name: skillName,
      category: suggestedCategory,
      level: 'Intermediate' // Default level
    });
  }

  private suggestCategory(skillName: string): string {
    const technicalKeywords = ['javascript', 'python', 'java', 'react', 'angular', 'node', 'html', 'css', 'sql', 'aws', 'docker', 'git'];
    const softSkillKeywords = ['leadership', 'communication', 'management', 'teamwork', 'problem', 'creative', 'strategic'];
    const languageKeywords = ['english', 'spanish', 'french', 'german', 'chinese', 'japanese'];

    const lowerSkillName = skillName.toLowerCase();

    if (technicalKeywords.some(keyword => lowerSkillName.includes(keyword))) {
      return 'Technical';
    } else if (softSkillKeywords.some(keyword => lowerSkillName.includes(keyword))) {
      return 'Soft';
    } else if (languageKeywords.some(keyword => lowerSkillName.includes(keyword))) {
      return 'Language';
    }

    return 'Other';
  }

  isSkillAlreadyAdded(skillName: string): boolean {
    return this.skills.some(s => s.name.toLowerCase() === skillName.toLowerCase());
  }

  getAdvancedSkillsCount(): number {
    return this.skills.filter(s => s.level === 'Expert' || s.level === 'Advanced').length;
  }

  // Getter methods for form validation
  get name() { return this.skillForm.get('name'); }
  get level() { return this.skillForm.get('level'); }
  get category() { return this.skillForm.get('category'); }
}