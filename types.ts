
export interface Project {
  title: string;
  description: string;
  link: string;
  tech: string[];
  image: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  grade: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string[];
}
