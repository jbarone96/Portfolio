export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectSection {
  title: string;
  content: string[];
}

export interface ProjectMedia {
  type: "image" | "video";
  src: string;
  alt: string;
  label?: string;
  poster?: string;

  /**
   * cover = fill the media viewport, cropping if necessary
   * contain = show the entire asset without cropping
   */
  fit?: "cover" | "contain";
}

export interface Project {
  title: string;
  slug: string;
  category: string;
  year: string;

  shortDescription: string;
  description: string;

  technologies: string[];

  media: ProjectMedia[];

  featured: boolean;

  metrics?: ProjectMetric[];
  links?: ProjectLink[];
  sections?: ProjectSection[];
}