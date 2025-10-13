# AI Resume Writer 🚀

A modern, professional resume builder powered by Angular 18 and AI-enhanced content generation. Create stunning resumes with intelligent suggestions and export them as high-quality PDFs.

![AI Resume Writer](https://img.shields.io/badge/Angular-18-red?style=for-the-badge&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript)
![Material Design](https://img.shields.io/badge/Material_Design-Latest-green?style=for-the-badge&logo=material-design)

## ✨ Features

### 🎯 Core Functionality
- **Multi-step Resume Builder**: Intuitive step-by-step process for creating professional resumes
- **AI-Enhanced Content**: Mock AI service that optimizes job descriptions, enhances summaries, and suggests relevant skills
- **PDF Export**: Generate and download professional PDFs using pdfmake library
- **Real-time Preview**: Live preview of your resume as you build it
- **Data Persistence**: Automatic saving to localStorage - never lose your progress

### 🎨 User Experience
- **Modern Material Design**: Clean, professional UI using Angular Material components
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Progress Tracking**: Visual progress indicator showing completion status
- **Form Validation**: Comprehensive validation with helpful error messages
- **Auto-save**: Automatic saving of form data with debounced updates

### 📋 Resume Sections
- **Personal Information**: Contact details, professional summary
- **Work Experience**: Job history with achievements and descriptions
- **Skills & Competencies**: Technical skills, soft skills, languages with proficiency levels
- **Education**: Academic background (extensible)

### 🤖 AI Features (Mock Implementation)
- **Enhanced Summaries**: AI-generated professional summaries based on your experience
- **Optimized Descriptions**: Improved job descriptions with action verbs and metrics
- **Skill Suggestions**: Intelligent skill recommendations based on your existing skills
- **Achievement Enhancement**: Better formatting and impact language for accomplishments

## 🛠️ Technology Stack

### Frontend Framework
- **Angular 18**: Latest version with standalone components
- **TypeScript 5.5**: Strong typing and modern JavaScript features
- **RxJS**: Reactive programming for data flow management

### UI/UX Libraries
- **Angular Material**: Comprehensive UI component library
- **Material Design Icons**: Professional icon set
- **Custom SCSS**: Responsive design and theming

### PDF Generation
- **pdfmake**: Professional PDF generation library
- **Custom PDF Templates**: Beautifully formatted resume layouts

### Development Tools
- **Angular CLI**: Project scaffolding and build tools
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting (configurable)

## 🚀 Quick Start

### Prerequisites

Ensure you have the following installed:
- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher (comes with Node.js)

### Installation Steps

1. **Clone the repository** (or use the provided code)
   ```bash
   git clone <repository-url>
   cd ai-resume-writer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

The application will automatically reload when you make changes to the source files.

## 📖 How to Use

### Step 1: Personal Information
1. Navigate to the **Personal Info** section (first step)
2. Fill in your basic contact information:
   - Full Name (required)
   - Email Address (required)
   - Phone Number (required)
   - Address (required)
   - LinkedIn Profile (optional)
   - Website/Portfolio (optional)
   - Professional Summary (optional - AI will enhance this)

### Step 2: Work Experience
1. Go to the **Work Experience** section
2. Add your job history:
   - Job Title and Company (required)
   - Location and dates (required)
   - Check "I currently work here" for your current job
   - Job Description (required)
   - Key Achievements (optional but recommended)
3. You can add multiple work experiences
4. Edit or delete entries as needed

### Step 3: Skills & Competencies
1. Navigate to the **Skills** section
2. Add your skills:
   - Use the autocomplete feature for common skills
   - Select appropriate category (Technical, Soft, Language, Other)
   - Choose your proficiency level (Beginner, Intermediate, Advanced, Expert)
3. Use the "Quick Add" buttons for popular skills
4. Skills are automatically organized by category

### Step 4: Generate & Export Resume
1. Go to the **Preview & Export** section
2. Check the completion status - ensure all required sections are filled
3. Click **"Generate Resume"** to create your AI-enhanced resume
4. Wait for the AI processing (2-4 seconds simulation)
5. Review the generated resume with:
   - Enhanced professional summary
   - Optimized job descriptions
   - Suggested additional skills
6. Export options:
   - **Preview PDF**: Opens PDF in new tab for review
   - **Download PDF**: Downloads the resume file directly

## 🏗️ Project Structure

```
ai-resume-writer/
├── src/
│   ├── app/
│   │   ├── components/           # Feature components
│   │   │   ├── personal-info/    # Personal information form
│   │   │   ├── work-experience/  # Work experience management
│   │   │   ├── skills/           # Skills and competencies
│   │   │   └── resume-preview/   # Preview and export
│   │   ├── services/             # Business logic services
│   │   │   ├── ai-resume.service.ts     # Mock AI enhancement
│   │   │   ├── pdf.service.ts           # PDF generation
│   │   │   └── resume-data.service.ts   # Data management
│   │   ├── models/               # TypeScript interfaces
│   │   │   └── resume.model.ts   # Data models
│   │   ├── app.component.*       # Main app component
│   │   ├── app.config.ts         # App configuration
│   │   └── app.routes.ts         # Routing configuration
│   ├── styles.scss               # Global styles and Material theme
│   └── index.html               # Main HTML file
├── package.json                 # Dependencies and scripts
├── angular.json                 # Angular CLI configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

### Key Files Explained

#### Services
- **`ai-resume.service.ts`**: Mock AI service that enhances resume content with realistic delays and improvements
- **`pdf.service.ts`**: Handles PDF generation using pdfmake with professional formatting
- **`resume-data.service.ts`**: Centralized data management with localStorage persistence

#### Components
- **`personal-info.component.*`**: Form for basic contact information with validation
- **`work-experience.component.*`**: Complex form for managing multiple job entries
- **`skills.component.*`**: Skills management with autocomplete and categorization
- **`resume-preview.component.*`**: AI generation trigger and PDF export functionality

#### Models
- **`resume.model.ts`**: TypeScript interfaces defining the data structure for all resume components

## 🔄 Data Flow

### Application Architecture

```
User Input → Form Components → Resume Data Service → AI Service → PDF Service
     ↓              ↓                    ↓              ↓           ↓
Validation → Auto-save → localStorage → Enhancement → PDF Export
```

### Detailed Flow

1. **Data Input**: User fills forms in components
2. **Validation**: Real-time form validation with error messages
3. **Auto-save**: Debounced saving to ResumeDataService (500ms delay)
4. **Persistence**: Automatic localStorage backup
5. **AI Processing**: Mock AI enhancement of content
6. **PDF Generation**: Professional PDF creation with pdfmake
7. **Export**: Download or preview generated resume

### State Management

- **Reactive Forms**: Angular reactive forms for complex validation
- **RxJS Observables**: Data flow management between components
- **BehaviorSubjects**: Centralized state in ResumeDataService
- **localStorage**: Persistence across browser sessions

## 🎨 Customization

### Styling
- Modify `src/styles.scss` for global theme changes
- Update Material Design palette in the theme configuration
- Component-specific styles in respective `.scss` files

### AI Enhancement
- Customize AI responses in `ai-resume.service.ts`
- Adjust enhancement algorithms and templates
- Modify suggestion logic for skills and achievements

### PDF Templates
- Update PDF layout in `pdf.service.ts`
- Customize colors, fonts, and formatting
- Add new sections or modify existing ones

## 🧪 Development

### Available Scripts

```bash
# Development server
npm start
ng serve

# Build for production
npm run build
ng build

# Run tests
npm test
ng test

# Lint code
npm run lint
ng lint

# Build and serve production build
npm run build && ng serve --configuration production
```

### Development Guidelines

1. **Component Structure**: Use standalone components (Angular 18 pattern)
2. **Type Safety**: Leverage TypeScript for all data structures
3. **Reactive Programming**: Use RxJS for data flow management
4. **Material Design**: Follow Material Design principles for UI consistency
5. **Responsive Design**: Ensure mobile-first responsive design

## 🚀 Production Deployment

### Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized production files.

### Deployment Options

1. **Static Hosting**: Deploy `dist/` folder to services like:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3 + CloudFront

2. **Server Deployment**: Use the built files with any web server:
   - Nginx
   - Apache
   - IIS

### Environment Configuration

For production deployment, consider:
- Setting up proper error handling
- Configuring analytics
- Adding real AI service integration
- Implementing user authentication (if needed)

## 🔧 Troubleshooting

### Common Issues

1. **Node Version Compatibility**
   ```bash
   # Check Node version
   node --version
   # Should be 18.x or higher
   ```

2. **Dependency Conflicts**
   ```bash
   # Clear node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Angular CLI Issues**
   ```bash
   # Update Angular CLI globally
   npm install -g @angular/cli@18
   ```

4. **PDF Generation Issues**
   - Ensure pdfmake is properly installed
   - Check browser compatibility for PDF features
   - Verify font loading for PDF generation

### Performance Optimization

- **Lazy Loading**: Consider implementing lazy loading for large applications
- **OnPush Strategy**: Use OnPush change detection for better performance
- **Bundle Analysis**: Use `ng build --stats-json` and webpack-bundle-analyzer

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Standards
- Follow Angular style guide
- Write unit tests for new features
- Ensure responsive design compatibility
- Update documentation for new features

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Angular Team**: For the amazing framework
- **Material Design Team**: For the beautiful UI components
- **pdfmake**: For excellent PDF generation capabilities
- **Community**: For inspiration and best practices

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the project structure and data flow
3. Examine the component implementations for examples
4. Create an issue with detailed information about the problem

---

**Built with ❤️ using Angular 18 and Material Design**

*Happy resume building! 🎉*