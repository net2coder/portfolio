
export type ProjectTag = string;

export interface Project {
  id: string; // Changed from number to string to match Firestore document IDs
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
}
