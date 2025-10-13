import { Routes } from '@angular/router';
import { PersonalInfoComponent } from './components/personal-info/personal-info.component';
import { WorkExperienceComponent } from './components/work-experience/work-experience.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ResumePreviewComponent } from './components/resume-preview/resume-preview.component';

export const routes: Routes = [
  { path: '', redirectTo: '/personal-info', pathMatch: 'full' },
  { path: 'personal-info', component: PersonalInfoComponent },
  { path: 'work-experience', component: WorkExperienceComponent },
  { path: 'skills', component: SkillsComponent },
  { path: 'preview', component: ResumePreviewComponent },
  { path: '**', redirectTo: '/personal-info' }
];
