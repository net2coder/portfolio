
export type ProjectTag = string;

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  tags: ProjectTag[];
  github?: string;
  external?: string;
  image?: string;
  category: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  longDescription?: string;
  features?: string[];
  challenges?: string[];
  solutions?: string[];
  timeline?: string;
  team?: string[];
  clientName?: string;
  clientIndustry?: string;
  testimonial?: string;
  videoUrl?: string;
  galleryImages?: string[];
}

export interface ProjectFormValues {
  title: string;
  description: string;
  technologies: string;
  tags: string;
  github: string;
  external: string;
  image: string;
  category: string;
  featured: boolean;
  longDescription?: string;
  features?: string;
  challenges?: string;
  solutions?: string;
  timeline?: string;
  team?: string;
  clientName?: string;
  clientIndustry?: string;
  testimonial?: string;
  videoUrl?: string;
  galleryImages?: string;
}
