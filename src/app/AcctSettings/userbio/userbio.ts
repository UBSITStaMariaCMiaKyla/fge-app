import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Resume {
  fullName: string;
  title: string;
  email: string;
  location: string;
  education: string;
  skills: string[];
  experience: string[];
  achievements: string[];
  summary: string;
}

@Component({
  selector: 'app-userbio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './userbio.html',
  styleUrl: './userbio.css',
})
export class Userbio {
  resume: Resume = {
    fullName: 'Mia Kyla C. Sta. Maria',
    title: 'Bachelor of Science in Information Technology Student',
    email: '20232386@s.ubaguio.edu',
    location: 'Baguio City, Philippines',
    education:
      'University of Baguio – Bachelor of Science in Information Technology (2023–Present)',
    summary:
      'A motivated Information Technology student at the University of Baguio with strong interest in web development and system design. Demonstrates discipline, creativity, and commitment through academic projects and artistic pursuits. Continuously improving technical skills while maintaining strong academic performance.',
    skills: [
      'HTML, CSS fundamentals',
      'Angular basics (components, templates)',
      'TypeScript fundamentals (types, objects)',
      'Basic Git & GitHub workflow',
      'Problem-solving and logical thinking',
      'Traditional art: painting, live sketching, portraiture'
    ],
    experience: [
      'Built a simple Angular SPA project for APPDEV1 requirements',
      'Created UI components (Home, Profile, Forms, Navigation)',
      'Participated in art exhibits and showcased traditional artworks'
    ],
    achievements: [
      'Completed multiple hands-on programming activities in APPDEV1',
      'Active participant in school or local art exhibits',
      'Consistent effort in improving technical and creative skills'
    ]
  };
}
