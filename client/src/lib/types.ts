export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
  icon: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: string;
  percentage: number;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  detailsLink: string;
  githubLink: string;
}

export interface ContactInfo {
  email: string;
  location: string;
  phone: string;
  socialLinks: {
    linkedin: string;
    github: string;
    twitter: string;
    instagram: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
