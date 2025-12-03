export interface HeaderContacts {
  website?: string;
  email?: string;
  phone?: string;
  twitter?: string;
  linkedin?: string;
  github?: string;
}

export interface HeaderSection {
  name: string;
  shortAbout: string;
  location?: string;
  contacts: HeaderContacts;
  skills: string[];
}

export interface WorkExperienceItem {
  company: string;
  link: string;
  location: string;
  contract: string;
  title: string;
  start: string;
  end?: string | null;
  description: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  start: string;
  end: string;
}

export interface ResumeData {
  header: HeaderSection;
  summary: string;
  workExperience: WorkExperienceItem[];
  education: EducationItem[];
}
