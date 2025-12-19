// This file is deprecated - use contentService.ts instead
// Keeping for backward compatibility during migration

import { 
  getProjects, 
  getFeaturedProjects as getFeatured, 
  getProjectById as getById,
  createProject as create,
  updateProject as update,
  deleteProject as remove
} from './contentService';
import { Project as ContentProject } from './contentService';
import { Project, ProjectFormValues } from '@/models/Project';

// Re-export functions from contentService with adapted types
export const getAllProjects = async (): Promise<Project[]> => {
  const projects = await getProjects();
  return projects.map(adaptContentProjectToProject);
};

export const getProjectById = async (id: string): Promise<Project | undefined> => {
  const project = await getById(id);
  return project ? adaptContentProjectToProject(project) : undefined;
};

export const createProject = async (projectData: ProjectFormValues): Promise<Project> => {
  const newProject = await create({
    title: projectData.title,
    description: projectData.description,
    long_description: projectData.longDescription,
    technologies: projectData.technologies.split(',').map(t => t.trim()).filter(Boolean),
    tags: projectData.tags ? projectData.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
    github: projectData.github,
    external: projectData.external,
    image: projectData.image,
    category: projectData.category,
    featured: projectData.featured,
    features: projectData.features ? projectData.features.split('|').map(f => f.trim()).filter(Boolean) : [],
    challenges: projectData.challenges ? projectData.challenges.split('|').map(c => c.trim()).filter(Boolean) : [],
    solutions: projectData.solutions ? projectData.solutions.split('|').map(s => s.trim()).filter(Boolean) : [],
    team: projectData.team ? projectData.team.split('|').map(t => t.trim()).filter(Boolean) : [],
    gallery_images: projectData.galleryImages ? projectData.galleryImages.split('|').map(g => g.trim()).filter(Boolean) : [],
    timeline: projectData.timeline,
    client_name: projectData.clientName,
    client_industry: projectData.clientIndustry,
    testimonial: projectData.testimonial,
    video_url: projectData.videoUrl,
    sort_order: 0,
  });
  
  if (!newProject) {
    throw new Error('Failed to create project');
  }
  
  return adaptContentProjectToProject(newProject);
};

export const updateProject = async (id: string, projectData: ProjectFormValues): Promise<Project> => {
  const success = await update(id, {
    title: projectData.title,
    description: projectData.description,
    long_description: projectData.longDescription,
    technologies: projectData.technologies.split(',').map(t => t.trim()).filter(Boolean),
    tags: projectData.tags ? projectData.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
    github: projectData.github,
    external: projectData.external,
    image: projectData.image,
    category: projectData.category,
    featured: projectData.featured,
    features: projectData.features ? projectData.features.split('|').map(f => f.trim()).filter(Boolean) : [],
    challenges: projectData.challenges ? projectData.challenges.split('|').map(c => c.trim()).filter(Boolean) : [],
    solutions: projectData.solutions ? projectData.solutions.split('|').map(s => s.trim()).filter(Boolean) : [],
    team: projectData.team ? projectData.team.split('|').map(t => t.trim()).filter(Boolean) : [],
    gallery_images: projectData.galleryImages ? projectData.galleryImages.split('|').map(g => g.trim()).filter(Boolean) : [],
    timeline: projectData.timeline,
    client_name: projectData.clientName,
    client_industry: projectData.clientIndustry,
    testimonial: projectData.testimonial,
    video_url: projectData.videoUrl,
  });
  
  if (!success) {
    throw new Error('Failed to update project');
  }
  
  const updated = await getById(id);
  if (!updated) {
    throw new Error('Project not found after update');
  }
  
  return adaptContentProjectToProject(updated);
};

export const deleteProject = async (id: string): Promise<void> => {
  const success = await remove(id);
  if (!success) {
    throw new Error('Failed to delete project');
  }
};

export const getFeaturedProjects = async (): Promise<Project[]> => {
  const projects = await getFeatured();
  return projects.map(adaptContentProjectToProject);
};

export const getProjectsByCategory = async (category: string): Promise<Project[]> => {
  const projects = await getProjects();
  return projects.filter(p => p.category === category).map(adaptContentProjectToProject);
};

export const searchProjects = async (searchTerm: string): Promise<Project[]> => {
  const projects = await getProjects();
  
  if (!searchTerm.trim()) {
    return projects.map(adaptContentProjectToProject);
  }
  
  const lowerCaseSearchTerm = searchTerm.toLowerCase();
  
  return projects
    .filter(project => 
      project.title.toLowerCase().includes(lowerCaseSearchTerm) ||
      project.description.toLowerCase().includes(lowerCaseSearchTerm) ||
      (project.long_description?.toLowerCase().includes(lowerCaseSearchTerm)) ||
      project.technologies.some(tech => tech.toLowerCase().includes(lowerCaseSearchTerm)) ||
      project.tags.some(tag => tag.toLowerCase().includes(lowerCaseSearchTerm))
    )
    .map(adaptContentProjectToProject);
};

export const getRecentProjects = async (count: number = 4): Promise<Project[]> => {
  const projects = await getProjects();
  return projects
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, count)
    .map(adaptContentProjectToProject);
};

// Initialize function (no longer needed with Supabase, but kept for compatibility)
export const initializeProjectsCollection = async (): Promise<void> => {
  // No-op - data is seeded via Supabase migrations
};

// Helper function to adapt ContentProject to Project
function adaptContentProjectToProject(cp: ContentProject): Project {
  return {
    id: cp.id,
    title: cp.title,
    description: cp.description,
    longDescription: cp.long_description,
    technologies: cp.technologies,
    tags: cp.tags,
    github: cp.github,
    external: cp.external,
    image: cp.image,
    category: cp.category,
    featured: cp.featured,
    features: cp.features,
    challenges: cp.challenges,
    solutions: cp.solutions,
    team: cp.team,
    galleryImages: cp.gallery_images,
    timeline: cp.timeline,
    clientName: cp.client_name,
    clientIndustry: cp.client_industry,
    testimonial: cp.testimonial,
    videoUrl: cp.video_url,
    createdAt: cp.created_at,
    updatedAt: cp.updated_at,
  };
}
