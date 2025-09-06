export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  avatar: string;
}

export interface AboutInfo {
  description: string;
  journey: string;
  interests: string;
  education: Education;
  codingProfiles: CodingProfile[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
}

export interface CodingProfile {
  name: string;
  username: string;
  url: string;
  icon: string;
}

export interface Stat {
  number: string;
  label: string;
  suffix: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  type: 'current' | 'past';
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  links: {
    github: string;
    demo: string;
  };
}

export interface Certification {
  title: string;
  issuer: string;
  icon: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  about: AboutInfo;
  stats: Stat[];
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
  socialLinks: SocialLink[];
  navigation: NavItem[];
}
