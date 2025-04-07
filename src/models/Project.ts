
export type ProjectTag = string;

export interface Project {
  id: number;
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
}
