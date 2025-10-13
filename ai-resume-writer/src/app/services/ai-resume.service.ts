import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { ResumeData, GeneratedResume, WorkExperience } from '../models/resume.model';

@Injectable({
  providedIn: 'root'
})
export class AiResumeService {

  constructor() { }

  /**
   * Mock AI service that generates an enhanced resume
   * Simulates API call with delay and returns optimized content
   */
  generateResume(resumeData: ResumeData): Observable<GeneratedResume> {
    const enhancedResume: GeneratedResume = {
      id: this.generateId(),
      data: resumeData,
      generatedContent: {
        enhancedSummary: this.generateEnhancedSummary(resumeData),
        optimizedExperience: this.optimizeWorkExperience(resumeData.workExperience),
        suggestedSkills: this.suggestAdditionalSkills(resumeData.skills.map(s => s.name))
      },
      createdAt: new Date()
    };

    // Simulate API delay (2-4 seconds)
    const randomDelay = Math.random() * 2000 + 2000;
    return of(enhancedResume).pipe(delay(randomDelay));
  }

  /**
   * Generate an enhanced professional summary based on user input
   */
  private generateEnhancedSummary(resumeData: ResumeData): string {
    const { personalInfo, workExperience, skills } = resumeData;
    
    // Extract key information
    const totalExperience = this.calculateTotalExperience(workExperience);
    const topSkills = skills.slice(0, 3).map(s => s.name).join(', ');
    const industries = [...new Set(workExperience.map(exp => this.extractIndustry(exp.company)))];
    
    // Generate enhanced summary based on patterns
    const summaryTemplates = [
      `Results-driven professional with ${totalExperience} years of experience in ${industries.join(' and ')}. Expertise in ${topSkills} with a proven track record of delivering high-impact solutions. Passionate about leveraging technology to drive business growth and innovation.`,
      
      `Accomplished ${this.extractPrimaryRole(workExperience)} with ${totalExperience} years of progressive experience. Specialized in ${topSkills} with demonstrated success in ${industries.join(' and ')} sectors. Known for strategic thinking, problem-solving, and delivering results in fast-paced environments.`,
      
      `Dynamic professional combining ${totalExperience} years of hands-on experience with expertise in ${topSkills}. Proven ability to lead cross-functional teams and drive organizational success in ${industries.join(' and ')} industries. Committed to continuous learning and innovation.`
    ];

    // Return a random template or use user's summary if provided
    if (personalInfo.summary && personalInfo.summary.length > 50) {
      return this.enhanceUserSummary(personalInfo.summary, topSkills, totalExperience);
    }
    
    return summaryTemplates[Math.floor(Math.random() * summaryTemplates.length)];
  }

  /**
   * Optimize work experience descriptions with action verbs and metrics
   */
  private optimizeWorkExperience(experiences: WorkExperience[]): WorkExperience[] {
    return experiences.map(exp => ({
      ...exp,
      description: this.enhanceJobDescription(exp.description),
      achievements: exp.achievements.map(achievement => this.enhanceAchievement(achievement))
    }));
  }

  /**
   * Suggest additional relevant skills based on existing skills
   */
  private suggestAdditionalSkills(existingSkills: string[]): string[] {
    const skillSuggestions: { [key: string]: string[] } = {
      'JavaScript': ['TypeScript', 'Node.js', 'React', 'Vue.js'],
      'Python': ['Django', 'Flask', 'Data Analysis', 'Machine Learning'],
      'Java': ['Spring Boot', 'Hibernate', 'Maven', 'JUnit'],
      'React': ['Redux', 'Next.js', 'Jest', 'Webpack'],
      'Angular': ['TypeScript', 'RxJS', 'NgRx', 'Jasmine'],
      'Project Management': ['Agile', 'Scrum', 'Kanban', 'JIRA'],
      'Leadership': ['Team Building', 'Strategic Planning', 'Mentoring', 'Change Management']
    };

    const suggestions = new Set<string>();
    
    existingSkills.forEach(skill => {
      const related = skillSuggestions[skill];
      if (related) {
        related.forEach(suggestion => {
          if (!existingSkills.includes(suggestion)) {
            suggestions.add(suggestion);
          }
        });
      }
    });

    return Array.from(suggestions).slice(0, 5);
  }

  // Helper methods
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  private calculateTotalExperience(experiences: WorkExperience[]): string {
    if (experiences.length === 0) return '0';
    
    const totalMonths = experiences.reduce((total, exp) => {
      const start = new Date(exp.startDate);
      const end = exp.endDate ? new Date(exp.endDate) : new Date();
      const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
      return total + months;
    }, 0);

    const years = Math.floor(totalMonths / 12);
    return years > 0 ? `${years}+` : '1';
  }

  private extractIndustry(company: string): string {
    // Simple industry extraction based on company name patterns
    const industryKeywords: { [key: string]: string } = {
      'tech': 'Technology',
      'software': 'Technology',
      'bank': 'Finance',
      'financial': 'Finance',
      'health': 'Healthcare',
      'medical': 'Healthcare',
      'retail': 'Retail',
      'consulting': 'Consulting',
      'education': 'Education'
    };

    const lowerCompany = company.toLowerCase();
    for (const [keyword, industry] of Object.entries(industryKeywords)) {
      if (lowerCompany.includes(keyword)) {
        return industry;
      }
    }
    return 'Business';
  }

  private extractPrimaryRole(experiences: WorkExperience[]): string {
    if (experiences.length === 0) return 'Professional';
    
    const latestJob = experiences[0]; // Assuming sorted by most recent
    const title = latestJob.jobTitle.toLowerCase();
    
    if (title.includes('developer') || title.includes('engineer')) return 'Software Engineer';
    if (title.includes('manager')) return 'Manager';
    if (title.includes('analyst')) return 'Analyst';
    if (title.includes('designer')) return 'Designer';
    if (title.includes('consultant')) return 'Consultant';
    
    return 'Professional';
  }

  private enhanceUserSummary(summary: string, topSkills: string, experience: string): string {
    // Add professional keywords and structure to user's summary
    const enhanced = summary.replace(/\b(I am|I have|I)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    
    return `${enhanced} With ${experience} years of experience and expertise in ${topSkills}, I bring a unique combination of technical skills and business acumen to drive organizational success.`;
  }

  private enhanceJobDescription(description: string): string {
    // Add action verbs and professional language
    const actionVerbs = ['Developed', 'Implemented', 'Led', 'Managed', 'Created', 'Optimized', 'Streamlined'];
    
    if (!description.match(/^(Developed|Implemented|Led|Managed|Created|Optimized|Streamlined|Built|Designed)/)) {
      const verb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];
      return `${verb} ${description.toLowerCase()}`;
    }
    
    return description;
  }

  private enhanceAchievement(achievement: string): string {
    // Enhance achievements with metrics and impact language
    const enhancements = [
      'resulting in improved efficiency',
      'leading to increased productivity',
      'contributing to cost savings',
      'driving business growth',
      'enhancing user experience'
    ];
    
    if (!achievement.includes('%') && !achievement.includes('$') && !achievement.includes('increased')) {
      const enhancement = enhancements[Math.floor(Math.random() * enhancements.length)];
      return `${achievement}, ${enhancement}`;
    }
    
    return achievement;
  }
}