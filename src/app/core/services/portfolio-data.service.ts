import { Injectable, signal } from '@angular/core';
import {
  SkillCategory,
  Experience,
  Project,
  Certification,
  ContactInfo,
} from '../interfaces/portfolio.interface';

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  readonly professionalSummary = signal<string>(
    `I'm a results-driven Full-Stack Developer with hands-on experience building scalable web applications, cloud-based solutions, automation systems, and AI-powered tools. I work primarily with Angular, Node.js, MongoDB, Python, and Google Cloud Platform, with a strong interest in cloud infrastructure, data engineering, and AI/ML. I enjoy turning ideas into reliable, maintainable software that solves real-world problems.`
  );

  readonly roles = signal<string[]>([
    'Software Developer',
    'Web Developer (MEAN Stack)',
    'Cloud Engineer',
    'Data Engineer',
    'DevOps',
    'AI/ML',
  ]);

  readonly skills = signal<SkillCategory[]>([
    {
      category: 'Frontend',
      skills: [
        { name: 'Angular' },
        { name: 'TypeScript' },
        { name: 'RxJS' },
        { name: 'HTML5' },
        { name: 'CSS3' },
        { name: 'Bootstrap' },
        { name: 'Tailwind CSS' },
        { name: 'Capacitor' },
      ],
    },
    {
      category: 'Backend',
      skills: [{ name: 'Node.js' }, { name: 'Express.js' }],
    },
    {
      category: 'Databases',
      skills: [
        { name: 'MongoDB' },
        { name: 'MySQL' },
        { name: 'JSON Persistence' },
      ],
    },
    {
      category: 'Languages',
      skills: [
        { name: 'JavaScript (ES6+)' },
        { name: 'Python' },
        { name: 'Java (DSA)' },
        { name: 'HTML5' },
        { name: 'CSS3' },
      ],
    },
    {
      category: 'Tools',
      skills: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'Postman' }],
    },
    {
      category: 'Cloud',
      skills: [
        { name: 'Google Cloud Platform (GCP)' },
        { name: 'AWS' },
      ],
    },
  ]);

  readonly experiences = signal<Experience[]>([
    {
      company: 'Scalar TechHub',
      role: 'MEAN Stack Developer',
      location: 'Pune',
      duration: 'Sep 2025 – Feb 2026',
      highlights: [
        'Developed and maintained production-grade Angular frontend applications, implementing responsive UI components serving 1,000+ concurrent users.',
        'Performed API testing and integration with backend services, ensuring seamless data exchange and error-free REST API consumption.',
        'Contributed to industry project maintenance cycles, resolving bugs and improving application stability.',
      ],
    },
    {
      company: 'MobiCloud Technologies',
      role: 'MEAN Stack Developer',
      location: 'Pune',
      duration: 'Jul 2024 – Mar 2025',
      highlights: [
        'Built and maintained application frontend components using Angular, reducing page load time by 30% through component-level optimizations.',
        'Conducted API testing and integration using Postman and custom scripts, enabling reliable communication between frontend and backend.',
        'Handled database operations in MySQL and MongoDB, maintaining data integrity for production deployments.',
        'Managed industry project lifecycle maintenance, collaborating with cross-functional teams on iterative delivery.',
      ],
    },
  ]);

  readonly projects = signal<Project[]>([
    {
      title: 'Smart View Technology',
      description:
        'Smart-View Technology brings IoT devices to life from visualization through analytics & machine learning. Smart-View IoT accelerates digital transformation, delivering insight and action from your data. Migrated from Angular 12 to Angular 18 and added new features.',
      techStack: ['Angular 18', 'TypeScript', 'IoT', 'Machine Learning', 'Analytics'],
      link: 'https://play.google.com/store/apps/details?id=za.co.smartview.utilities',
      linkType: 'playstore',
    },
    {
      title: 'Landis+Gyr Utilities',
      description:
        'Utility Monitor – Manage Water, Electricity, and Gas Consumption Effortlessly. Provides real-time monitoring and insights to help reduce waste, control costs, and support sustainability goals. Migrated from Angular 12 to Angular 18.',
      techStack: ['Angular 18', 'TypeScript', 'Smart Metering', 'IoT', 'Real-time Monitoring'],
      link: 'https://play.google.com/store/apps/details?id=com.landisgyr.utilities',
      linkType: 'playstore',
    },
    {
      title: 'MobiCloud Technologies',
      description:
        "Company website to showcase their domain-related work and services. Built and completely updated the website from the ground up.",
      techStack: ['Angular', 'TypeScript', 'SCSS', 'Responsive Design'],
      link: 'https://mobicloud.co.in/',
      linkType: 'website',
    },
    {
      title: 'Vijay Agency',
      description:
        'Premium roofing and infrastructure solutions website built to withstand the test of time. Designed and developed for showcasing products and services.',
      techStack: ['Angular', 'TypeScript', 'SCSS', 'Bootstrap'],
      link: 'https://vijayagency.in/',
      linkType: 'website',
    },
    {
      title: 'Instagram Clone',
      description:
        'An exact copy of the Instagram web application, replicating the full UI and user experience with pixel-perfect design.',
      techStack: ['Angular', 'TypeScript', 'SCSS', 'REST API'],
      link: 'https://github.com/zxaman/instagram-clone.git',
      linkType: 'github',
    },
    {
      title: 'AutoCalling App',
      description:
        'Outbound call automation platform automating sequential dialing for 500+ contacts per session. Features Excel-based contact management, real-time call status tracking via RxJS BehaviorSubject, and RESTful API integration with third-party telephony providers.',
      techStack: ['Angular', 'Capacitor', 'RxJS', 'REST API', 'Excel Integration'],
      link: 'https://github.com/zxaman/autocalling_app.git',
      linkType: 'github',
    },
  ]);

  readonly certifications = signal<Certification[]>([
    {
      title: 'Google AI Readiness',
      issuer: 'Google',
      link: 'https://www.skills.google/public_profiles/1a8ca960-10a7-433e-86b4-4114488379be/badges/16583800',
    },
    {
      title: 'BigQuery & Firebase',
      issuer: 'Google',
      link: 'https://www.skills.google/public_profiles/1a8ca960-10a7-433e-86b4-4114488379be/badges/13351926',
    },
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
      issuer: 'Oracle',
      link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=22EC8BD0347B296761DC22FFC4A2EA6ED049FED87FF7BA9994C392D9FDFD774D',
    },
  ]);

  readonly contactInfo = signal<ContactInfo>({
    email: 'aman.kumar.career9@gmail.com',
    phone: '+91-8308477769',
    linkedin: 'https://linkedin.com/in/aman-kumar-045a3a272',
    github: 'https://github.com/zxaman',
    resume: 'https://drive.google.com/file/d/1thwpyOgE1PLkCgGWRc0CdrB2Jo-zIpRY/view?usp=sharing',
    socials: [
      {
        platform: 'LinkedIn',
        url: 'https://linkedin.com/in/aman-kumar-045a3a272',
        icon: 'linkedin',
      },
      {
        platform: 'GitHub',
        url: 'https://github.com/zxaman',
        icon: 'github',
      },
      {
        platform: 'Email',
        url: 'mailto:aman.kumar.career9@gmail.com',
        icon: 'email',
      },
    ],
  });
}
