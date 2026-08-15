export interface ExperienceHighlight {
  value?: string;
  text: string;
}

export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
  highlights: ExperienceHighlight[];
  technologies?: string[];
}