export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  duration: string;
  highlights: string[];
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  link: string;
  linkType: 'playstore' | 'website' | 'github';
  image?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  link: string;
  icon?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resume: string;
  socials: SocialLink[];
}
