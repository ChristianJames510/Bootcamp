import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ResumeData, PersonalInfo, WorkExperience, Skill, Education, GeneratedResume } from '../models/resume.model';

@Injectable({
  providedIn: 'root'
})
export class ResumeDataService {
  
  private initialResumeData: ResumeData = {
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      linkedIn: '',
      website: '',
      summary: ''
    },
    workExperience: [],
    skills: [],
    education: []
  };

  private resumeDataSubject = new BehaviorSubject<ResumeData>(this.initialResumeData);
  private generatedResumeSubject = new BehaviorSubject<GeneratedResume | null>(null);

  public resumeData$ = this.resumeDataSubject.asObservable();
  public generatedResume$ = this.generatedResumeSubject.asObservable();

  constructor() {
    // Load from localStorage if available
    this.loadFromStorage();
  }

  /**
   * Get current resume data
   */
  getCurrentResumeData(): ResumeData {
    return this.resumeDataSubject.value;
  }

  /**
   * Get current generated resume
   */
  getCurrentGeneratedResume(): GeneratedResume | null {
    return this.generatedResumeSubject.value;
  }

  /**
   * Update personal information
   */
  updatePersonalInfo(personalInfo: PersonalInfo): void {
    const currentData = this.resumeDataSubject.value;
    const updatedData = {
      ...currentData,
      personalInfo: { ...personalInfo }
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Add work experience
   */
  addWorkExperience(experience: Omit<WorkExperience, 'id'>): void {
    const currentData = this.resumeDataSubject.value;
    const newExperience: WorkExperience = {
      ...experience,
      id: this.generateId()
    };
    
    const updatedData = {
      ...currentData,
      workExperience: [...currentData.workExperience, newExperience]
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Update work experience
   */
  updateWorkExperience(experience: WorkExperience): void {
    const currentData = this.resumeDataSubject.value;
    const updatedExperiences = currentData.workExperience.map(exp => 
      exp.id === experience.id ? experience : exp
    );
    
    const updatedData = {
      ...currentData,
      workExperience: updatedExperiences
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Remove work experience
   */
  removeWorkExperience(id: string): void {
    const currentData = this.resumeDataSubject.value;
    const updatedExperiences = currentData.workExperience.filter(exp => exp.id !== id);
    
    const updatedData = {
      ...currentData,
      workExperience: updatedExperiences
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Add skill
   */
  addSkill(skill: Omit<Skill, 'id'>): void {
    const currentData = this.resumeDataSubject.value;
    const newSkill: Skill = {
      ...skill,
      id: this.generateId()
    };
    
    const updatedData = {
      ...currentData,
      skills: [...currentData.skills, newSkill]
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Update skill
   */
  updateSkill(skill: Skill): void {
    const currentData = this.resumeDataSubject.value;
    const updatedSkills = currentData.skills.map(s => 
      s.id === skill.id ? skill : s
    );
    
    const updatedData = {
      ...currentData,
      skills: updatedSkills
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Remove skill
   */
  removeSkill(id: string): void {
    const currentData = this.resumeDataSubject.value;
    const updatedSkills = currentData.skills.filter(skill => skill.id !== id);
    
    const updatedData = {
      ...currentData,
      skills: updatedSkills
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Add education
   */
  addEducation(education: Omit<Education, 'id'>): void {
    const currentData = this.resumeDataSubject.value;
    const newEducation: Education = {
      ...education,
      id: this.generateId()
    };
    
    const updatedData = {
      ...currentData,
      education: [...currentData.education, newEducation]
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Update education
   */
  updateEducation(education: Education): void {
    const currentData = this.resumeDataSubject.value;
    const updatedEducation = currentData.education.map(edu => 
      edu.id === education.id ? education : edu
    );
    
    const updatedData = {
      ...currentData,
      education: updatedEducation
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Remove education
   */
  removeEducation(id: string): void {
    const currentData = this.resumeDataSubject.value;
    const updatedEducation = currentData.education.filter(edu => edu.id !== id);
    
    const updatedData = {
      ...currentData,
      education: updatedEducation
    };
    this.updateResumeData(updatedData);
  }

  /**
   * Set generated resume
   */
  setGeneratedResume(generatedResume: GeneratedResume | null): void {
    this.generatedResumeSubject.next(generatedResume);
    this.saveToStorage();
  }

  /**
   * Clear all data
   */
  clearAllData(): void {
    this.resumeDataSubject.next(this.initialResumeData);
    this.generatedResumeSubject.next(null);
    this.clearStorage();
  }

  /**
   * Check if resume data is complete enough for generation
   */
  isResumeDataComplete(): boolean {
    const data = this.resumeDataSubject.value;
    return !!(
      data.personalInfo.fullName &&
      data.personalInfo.email &&
      (data.workExperience.length > 0 || data.skills.length > 0)
    );
  }

  /**
   * Private method to update resume data and save to storage
   */
  private updateResumeData(data: ResumeData): void {
    this.resumeDataSubject.next(data);
    this.saveToStorage();
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  /**
   * Save data to localStorage
   */
  private saveToStorage(): void {
    try {
      localStorage.setItem('resumeData', JSON.stringify(this.resumeDataSubject.value));
      if (this.generatedResumeSubject.value) {
        localStorage.setItem('generatedResume', JSON.stringify(this.generatedResumeSubject.value));
      }
    } catch (error) {
      console.warn('Could not save to localStorage:', error);
    }
  }

  /**
   * Load data from localStorage
   */
  private loadFromStorage(): void {
    try {
      const savedResumeData = localStorage.getItem('resumeData');
      if (savedResumeData) {
        const data = JSON.parse(savedResumeData);
        this.resumeDataSubject.next(data);
      }

      const savedGeneratedResume = localStorage.getItem('generatedResume');
      if (savedGeneratedResume) {
        const generatedResume = JSON.parse(savedGeneratedResume);
        this.generatedResumeSubject.next(generatedResume);
      }
    } catch (error) {
      console.warn('Could not load from localStorage:', error);
    }
  }

  /**
   * Clear localStorage
   */
  private clearStorage(): void {
    try {
      localStorage.removeItem('resumeData');
      localStorage.removeItem('generatedResume');
    } catch (error) {
      console.warn('Could not clear localStorage:', error);
    }
  }
}