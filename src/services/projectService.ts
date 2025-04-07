
import { Project, ProjectFormValues } from '@/models/Project';

// Mock initial data using the projects from the Projects component
const initialProjects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform built with React, Node.js, and MongoDB. Includes features like product search, filtering, cart management, user authentication, and payment processing.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    tags: ["ecommerce", "fullstack", "web"], // Added tags array
    github: "https://github.com/net2coder/ecommerce-platform",
    external: "https://ecommerce-demo.net2coder.dev",
    image: "https://images.unsplash.com/photo-1633174524827-db00a6b7bc74?auto=format&fit=crop&w=800&q=60",
    category: "Full Stack",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Project Management Dashboard",
    description: "A comprehensive project management tool that helps teams track tasks, deadlines, and resources. Features include Kanban boards, Gantt charts, time tracking, and team collaboration tools.",
    technologies: ["Next.js", "TypeScript", "GraphQL", "PostgreSQL", "Docker"],
    tags: ["dashboard", "management", "saas"], // Added tags array
    github: "https://github.com/net2coder/project-dashboard",
    external: "https://pm-dashboard.net2coder.dev",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=60",
    category: "Full Stack",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// Local Storage keys
const PROJECTS_STORAGE_KEY = 'portfolio_projects';

// Initialize the projects in localStorage if they don't exist
const initializeProjects = (): void => {
  const existingProjects = localStorage.getItem(PROJECTS_STORAGE_KEY);
  if (!existingProjects) {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(initialProjects));
  }
};

// Get all projects
export const getAllProjects = (): Project[] => {
  initializeProjects();
  const projectsJson = localStorage.getItem(PROJECTS_STORAGE_KEY) || '[]';
  return JSON.parse(projectsJson);
};

// Get a project by ID
export const getProjectById = (id: number): Project | undefined => {
  const projects = getAllProjects();
  return projects.find(project => project.id === id);
};

// Create a new project
export const createProject = (projectData: ProjectFormValues): Project => {
  const projects = getAllProjects();
  
  // Generate a new ID (just find the max ID and add 1)
  const maxId = projects.reduce((max, project) => Math.max(max, project.id), 0);
  const newId = maxId + 1;
  
  // Format technologies as array
  const technologiesArray = projectData.technologies
    .split(',')
    .map(tech => tech.trim())
    .filter(tech => tech.length > 0);
  
  // Format tags as array
  const tagsArray = projectData.tags
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0);
  
  // Create the new project
  const newProject: Project = {
    id: newId,
    ...projectData,
    technologies: technologiesArray,
    tags: tagsArray, // Convert tags string to array
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  // Save to localStorage
  localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify([...projects, newProject]));
  
  return newProject;
};

// Update an existing project
export const updateProject = (id: number, projectData: ProjectFormValues): Project => {
  const projects = getAllProjects();
  const projectIndex = projects.findIndex(project => project.id === id);
  
  if (projectIndex === -1) {
    throw new Error(`Project with ID ${id} not found`);
  }
  
  // Format technologies as array
  const technologiesArray = projectData.technologies
    .split(',')
    .map(tech => tech.trim())
    .filter(tech => tech.length > 0);
  
  // Format tags as array
  const tagsArray = projectData.tags
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0);
  
  // Update the project
  const updatedProject: Project = {
    ...projects[projectIndex],
    ...projectData,
    technologies: technologiesArray,
    tags: tagsArray, // Convert tags string to array
    updatedAt: new Date().toISOString(),
  };
  
  projects[projectIndex] = updatedProject;
  
  // Save to localStorage
  localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
  
  return updatedProject;
};

// Delete a project
export const deleteProject = (id: number): void => {
  const projects = getAllProjects();
  const updatedProjects = projects.filter(project => project.id !== id);
  
  // Save to localStorage
  localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(updatedProjects));
};

// Get featured projects
export const getFeaturedProjects = (): Project[] => {
  const projects = getAllProjects();
  return projects.filter(project => project.featured);
};
