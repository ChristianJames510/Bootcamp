import { Injectable } from '@angular/core';
import { GeneratedResume } from '../models/resume.model';
import jsPDF from 'jspdf';

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  constructor() { }

  /**
   * Generate and download PDF resume using jsPDF
   */
  generatePDF(resume: GeneratedResume): void {
    const doc = new jsPDF();
    const { data, generatedContent } = resume;
    const { personalInfo, workExperience, skills } = data;

    let yPosition = 20;
    const margin = 20;
    const pageWidth = doc.internal.pageSize.width;
    const contentWidth = pageWidth - (margin * 2);

    // Header - Name and Contact Info
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text(personalInfo.fullName, margin, yPosition);
    yPosition += 10;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const contactInfo = [
      personalInfo.email,
      personalInfo.phone,
      personalInfo.address
    ].filter(Boolean).join(' | ');
    doc.text(contactInfo, margin, yPosition);
    yPosition += 8;

    if (personalInfo.linkedIn || personalInfo.website) {
      const links = [personalInfo.linkedIn, personalInfo.website].filter(Boolean).join(' | ');
      doc.text(links, margin, yPosition);
      yPosition += 8;
    }

    yPosition += 5;

    // Professional Summary
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('PROFESSIONAL SUMMARY', margin, yPosition);
    yPosition += 8;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const summaryLines = doc.splitTextToSize(generatedContent.enhancedSummary, contentWidth);
    doc.text(summaryLines, margin, yPosition);
    yPosition += summaryLines.length * 5 + 10;

    // Work Experience
    if (generatedContent.optimizedExperience.length > 0) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('PROFESSIONAL EXPERIENCE', margin, yPosition);
      yPosition += 10;

      generatedContent.optimizedExperience.forEach((exp, index) => {
        // Check if we need a new page
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }

        // Job Title and Dates
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text(exp.jobTitle, margin, yPosition);
        
        const dateRange = `${this.formatDate(exp.startDate)} - ${exp.endDate ? this.formatDate(exp.endDate) : 'Present'}`;
        const dateWidth = doc.getTextWidth(dateRange);
        doc.text(dateRange, pageWidth - margin - dateWidth, yPosition);
        yPosition += 6;

        // Company and Location
        doc.setFontSize(11);
        doc.setFont('helvetica', 'italic');
        doc.text(`${exp.company} | ${exp.location}`, margin, yPosition);
        yPosition += 8;

        // Description
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const descLines = doc.splitTextToSize(exp.description, contentWidth);
        doc.text(descLines, margin, yPosition);
        yPosition += descLines.length * 4 + 4;

        // Achievements
        if (exp.achievements.length > 0) {
          exp.achievements.forEach(achievement => {
            const achievementLines = doc.splitTextToSize(`• ${achievement}`, contentWidth - 10);
            doc.text(achievementLines, margin + 10, yPosition);
            yPosition += achievementLines.length * 4 + 2;
          });
        }

        yPosition += 5;
      });
    }

    // Skills
    if (skills.length > 0) {
      // Check if we need a new page
      if (yPosition > 220) {
        doc.addPage();
        yPosition = 20;
      }

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('CORE COMPETENCIES', margin, yPosition);
      yPosition += 10;

      // Group skills by category
      const skillsByCategory = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
          acc[skill.category] = [];
        }
        acc[skill.category].push(`${skill.name} (${skill.level})`);
        return acc;
      }, {} as { [key: string]: string[] });

      Object.entries(skillsByCategory).forEach(([category, skillList]) => {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(`${category}:`, margin, yPosition);
        yPosition += 5;

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const skillsText = skillList.join(' • ');
        const skillLines = doc.splitTextToSize(skillsText, contentWidth - 10);
        doc.text(skillLines, margin + 10, yPosition);
        yPosition += skillLines.length * 4 + 8;
      });

      // Suggested Skills
      if (generatedContent.suggestedSkills.length > 0) {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text('AI Suggested Skills:', margin, yPosition);
        yPosition += 5;

        doc.setFontSize(10);
        doc.setFont('helvetica', 'italic');
        const suggestedText = generatedContent.suggestedSkills.join(' • ');
        const suggestedLines = doc.splitTextToSize(suggestedText, contentWidth - 10);
        doc.text(suggestedLines, margin + 10, yPosition);
      }
    }

    // Download the PDF
    const fileName = `${personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;
    doc.save(fileName);
  }

  /**
   * Preview PDF in new tab
   */
  previewPDF(resume: GeneratedResume): void {
    const doc = new jsPDF();
    // Use the same generation logic as above
    this.buildPDFContent(doc, resume);
    
    // Open in new tab
    const pdfBlob = doc.output('blob');
    const url = URL.createObjectURL(pdfBlob);
    window.open(url, '_blank');
  }

  private buildPDFContent(doc: jsPDF, resume: GeneratedResume): void {
    const { data, generatedContent } = resume;
    const { personalInfo, workExperience, skills } = data;

    let yPosition = 20;
    const margin = 20;
    const pageWidth = doc.internal.pageSize.width;
    const contentWidth = pageWidth - (margin * 2);

    // Header - Name and Contact Info
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text(personalInfo.fullName, margin, yPosition);
    yPosition += 10;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const contactInfo = [
      personalInfo.email,
      personalInfo.phone,
      personalInfo.address
    ].filter(Boolean).join(' | ');
    doc.text(contactInfo, margin, yPosition);
    yPosition += 8;

    if (personalInfo.linkedIn || personalInfo.website) {
      const links = [personalInfo.linkedIn, personalInfo.website].filter(Boolean).join(' | ');
      doc.text(links, margin, yPosition);
      yPosition += 8;
    }

    yPosition += 5;

    // Professional Summary
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('PROFESSIONAL SUMMARY', margin, yPosition);
    yPosition += 8;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const summaryLines = doc.splitTextToSize(generatedContent.enhancedSummary, contentWidth);
    doc.text(summaryLines, margin, yPosition);
    yPosition += summaryLines.length * 5 + 10;

    // Work Experience
    if (generatedContent.optimizedExperience.length > 0) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('PROFESSIONAL EXPERIENCE', margin, yPosition);
      yPosition += 10;

      generatedContent.optimizedExperience.forEach((exp) => {
        // Check if we need a new page
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }

        // Job Title and Dates
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text(exp.jobTitle, margin, yPosition);
        
        const dateRange = `${this.formatDate(exp.startDate)} - ${exp.endDate ? this.formatDate(exp.endDate) : 'Present'}`;
        const dateWidth = doc.getTextWidth(dateRange);
        doc.text(dateRange, pageWidth - margin - dateWidth, yPosition);
        yPosition += 6;

        // Company and Location
        doc.setFontSize(11);
        doc.setFont('helvetica', 'italic');
        doc.text(`${exp.company} | ${exp.location}`, margin, yPosition);
        yPosition += 8;

        // Description
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const descLines = doc.splitTextToSize(exp.description, contentWidth);
        doc.text(descLines, margin, yPosition);
        yPosition += descLines.length * 4 + 4;

        // Achievements
        if (exp.achievements.length > 0) {
          exp.achievements.forEach(achievement => {
            const achievementLines = doc.splitTextToSize(`• ${achievement}`, contentWidth - 10);
            doc.text(achievementLines, margin + 10, yPosition);
            yPosition += achievementLines.length * 4 + 2;
          });
        }

        yPosition += 5;
      });
    }

    // Skills
    if (skills.length > 0) {
      // Check if we need a new page
      if (yPosition > 220) {
        doc.addPage();
        yPosition = 20;
      }

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('CORE COMPETENCIES', margin, yPosition);
      yPosition += 10;

      // Group skills by category
      const skillsByCategory = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
          acc[skill.category] = [];
        }
        acc[skill.category].push(`${skill.name} (${skill.level})`);
        return acc;
      }, {} as { [key: string]: string[] });

      Object.entries(skillsByCategory).forEach(([category, skillList]) => {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(`${category}:`, margin, yPosition);
        yPosition += 5;

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const skillsText = skillList.join(' • ');
        const skillLines = doc.splitTextToSize(skillsText, contentWidth - 10);
        doc.text(skillLines, margin + 10, yPosition);
        yPosition += skillLines.length * 4 + 8;
      });

      // Suggested Skills
      if (generatedContent.suggestedSkills.length > 0) {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text('AI Suggested Skills:', margin, yPosition);
        yPosition += 5;

        doc.setFontSize(10);
        doc.setFont('helvetica', 'italic');
        const suggestedText = generatedContent.suggestedSkills.join(' • ');
        const suggestedLines = doc.splitTextToSize(suggestedText, contentWidth - 10);
        doc.text(suggestedLines, margin + 10, yPosition);
      }
    }
  }

  /**
   * Format date for display
   */
  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'short' 
    };
    return date.toLocaleDateString('en-US', options);
  }
}