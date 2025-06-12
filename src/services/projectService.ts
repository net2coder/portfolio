import { collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc, query, where, orderBy, limit } from "firebase/firestore";
import { db } from '@/firebase/config';
import { Project, ProjectFormValues } from '@/models/Project';

const PROJECTS_COLLECTION = 'projects';

// Initialize the database with sample data if it's empty
export const initializeProjectsCollection = async (): Promise<void> => {
  const projectsSnapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
  
  if (projectsSnapshot.empty) {
    const initialProjects = [
      {
        title: "E-commerce Platform",
        description: "A full-featured e-commerce platform built with React, Node.js, and MongoDB. Includes features like product search, filtering, cart management, user authentication, and payment processing.",
        technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
        tags: ["ecommerce", "fullstack", "web"],
        github: "https://github.com/net2coder/ecommerce-platform",
        external: "https://ecommerce-demo.net2coder.dev",
        image: "https://images.unsplash.com/photo-1633174524827-db00a6b7bc74?auto=format&fit=crop&w=800&q=60",
        category: "Full Stack",
        featured: true,
        longDescription: "A comprehensive e-commerce solution built with React, Node.js, and MongoDB. This platform provides a seamless shopping experience with advanced features like real-time product search, user authentication, shopping cart management, secure checkout with Stripe integration, and order tracking.",
        features: [
          "User authentication and account management",
          "Product catalog with categories and filters",
          "Advanced search functionality",
          "Shopping cart and wishlist",
          "Secure checkout with multiple payment options",
          "Order history and tracking",
          "Admin dashboard for inventory management"
        ],
        challenges: [
          "Implementing secure payment processing",
          "Building a responsive and intuitive user interface",
          "Optimizing database queries for large product catalogs",
          "Ensuring data consistency across the application"
        ],
        solutions: [
          "Integrated Stripe API with custom hooks for payment processing",
          "Used Tailwind CSS for responsive design across all device sizes",
          "Implemented database indexing and pagination for efficient queries",
          "Utilized Redux for global state management and data consistency"
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        title: "Project Management Dashboard",
        description: "A comprehensive project management tool that helps teams track tasks, deadlines, and resources. Features include Kanban boards, Gantt charts, time tracking, and team collaboration tools.",
        technologies: ["Next.js", "TypeScript", "GraphQL", "PostgreSQL", "Docker"],
        tags: ["dashboard", "management", "saas"],
        github: "https://github.com/net2coder/project-dashboard",
        external: "https://pm-dashboard.net2coder.dev",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=60",
        category: "Full Stack",
        featured: true,
        longDescription: "A feature-rich project management application built with Next.js, TypeScript, GraphQL, and PostgreSQL. This dashboard helps teams track projects, manage tasks, visualize timelines, and collaborate effectively with features like drag-and-drop task management, real-time updates, and detailed reporting.",
        features: [
          "Kanban board with drag-and-drop functionality",
          "Gantt chart for project timeline visualization",
          "Team collaboration tools with comments and notifications",
          "Task assignment and priority management",
          "Time tracking and reporting",
          "Project analytics and insights dashboard",
          "Integration with calendar and email services"
        ],
        challenges: [
          "Creating an intuitive drag-and-drop interface",
          "Implementing real-time updates across team members",
          "Building efficient data synchronization between frontend and backend",
          "Designing responsive visualizations for complex project data"
        ],
        solutions: [
          "Leveraged React DnD library for smooth drag-and-drop functionality",
          "Utilized GraphQL subscriptions for real-time data updates",
          "Implemented optimistic UI updates with proper error handling",
          "Used Recharts for responsive and interactive data visualizations"
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    
    for (const project of initialProjects) {
      await addDoc(collection(db, PROJECTS_COLLECTION), project);
    }
  }
};

// Get all projects
export const getAllProjects = async (): Promise<Project[]> => {
  try {
    await initializeProjectsCollection();
    const projectsQuery = query(collection(db, PROJECTS_COLLECTION), orderBy("updatedAt", "desc"));
    const projectsSnapshot = await getDocs(projectsQuery);
    
    return projectsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Project));
  } catch (error) {
    console.error('Error getting projects:', error);
    throw error;
  }
};

// Get a project by ID
export const getProjectById = async (id: string): Promise<Project | undefined> => {
  try {
    const projectDoc = await getDoc(doc(db, PROJECTS_COLLECTION, id));
    if (projectDoc.exists()) {
      return { id: projectDoc.id, ...projectDoc.data() } as Project;
    }
    return undefined;
  } catch (error) {
    console.error('Error getting project:', error);
    throw error;
  }
};

// Create a new project
export const createProject = async (projectData: ProjectFormValues): Promise<Project> => {
  try {
    // Format technologies as array
    const technologiesArray = projectData.technologies
      .split(',')
      .map(tech => tech.trim())
      .filter(tech => tech.length > 0);
    
    // Format tags as array
    const tagsArray = projectData.tags
      ? projectData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
      : [];
    
    // Process all array fields with | delimiter
    const processPipeDelimitedField = (field?: string): string[] => {
      return field ? field.split('|').map(item => item.trim()).filter(item => item.length > 0) : [];
    };
    
    // Create the new project with all fields
    const timestamp = new Date().toISOString();
    const newProject = {
      ...projectData,
      technologies: technologiesArray,
      tags: tagsArray,
      features: processPipeDelimitedField(projectData.features),
      challenges: processPipeDelimitedField(projectData.challenges),
      solutions: processPipeDelimitedField(projectData.solutions),
      team: projectData.team ? processPipeDelimitedField(projectData.team) : undefined,
      galleryImages: projectData.galleryImages ? processPipeDelimitedField(projectData.galleryImages) : undefined,
      createdAt: timestamp,
      updatedAt: timestamp,
      // Clean up empty string fields
      github: projectData.github || undefined,
      external: projectData.external || undefined,
      image: projectData.image || undefined,
      longDescription: projectData.longDescription || undefined,
      timeline: projectData.timeline || undefined,
      clientName: projectData.clientName || undefined,
      clientIndustry: projectData.clientIndustry || undefined,
      testimonial: projectData.testimonial || undefined,
      videoUrl: projectData.videoUrl || undefined,
    };
    
    // Add to Firestore
    const docRef = await addDoc(collection(db, PROJECTS_COLLECTION), newProject);
    
    return { 
      id: docRef.id,
      ...newProject
    } as Project;
  } catch (error) {
    console.error('Failed to create project:', error);
    throw error;
  }
};

// Update an existing project
export const updateProject = async (id: string, projectData: ProjectFormValues): Promise<Project> => {
  try {
    const projectRef = doc(db, PROJECTS_COLLECTION, id);
    
    // Process array fields
    const processPipeDelimitedField = (field?: string): string[] => {
      return field ? field.split('|').map(item => item.trim()).filter(item => item.length > 0) : [];
    };
    
    // Format technologies as array
    const technologiesArray = projectData.technologies
      .split(',')
      .map(tech => tech.trim())
      .filter(tech => tech.length > 0);
    
    // Format tags as array
    const tagsArray = projectData.tags
      ? projectData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
      : [];
    
    // Update the project with all fields
    const updatedProject = {
      ...projectData,
      technologies: technologiesArray,
      tags: tagsArray,
      features: processPipeDelimitedField(projectData.features),
      challenges: processPipeDelimitedField(projectData.challenges),
      solutions: processPipeDelimitedField(projectData.solutions),
      team: projectData.team ? processPipeDelimitedField(projectData.team) : undefined,
      galleryImages: projectData.galleryImages ? processPipeDelimitedField(projectData.galleryImages) : undefined,
      updatedAt: new Date().toISOString(),
      // Clean up empty string fields
      github: projectData.github || undefined,
      external: projectData.external || undefined,
      image: projectData.image || undefined,
      longDescription: projectData.longDescription || undefined,
      timeline: projectData.timeline || undefined,
      clientName: projectData.clientName || undefined,
      clientIndustry: projectData.clientIndustry || undefined,
      testimonial: projectData.testimonial || undefined,
      videoUrl: projectData.videoUrl || undefined,
    };
    
    await updateDoc(projectRef, updatedProject);
    
    return {
      id,
      ...updatedProject
    } as Project;
  } catch (error) {
    console.error('Failed to update project:', error);
    throw error;
  }
};

// Delete a project
export const deleteProject = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, PROJECTS_COLLECTION, id));
  } catch (error) {
    console.error('Failed to delete project:', error);
    throw error;
  }
};

// Get featured projects
export const getFeaturedProjects = async (): Promise<Project[]> => {
  try {
    await initializeProjectsCollection();
    const q = query(
      collection(db, PROJECTS_COLLECTION),
      where("featured", "==", true),
      orderBy("updatedAt", "desc")
    );
    const featuredSnapshot = await getDocs(q);
    return featuredSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Project));
  } catch (error) {
    console.error('Error getting featured projects:', error);
    throw error;
  }
};

// Get projects by category
export const getProjectsByCategory = async (category: string): Promise<Project[]> => {
  try {
    const q = query(
      collection(db, PROJECTS_COLLECTION),
      where("category", "==", category),
      orderBy("updatedAt", "desc")
    );
    const projectsSnapshot = await getDocs(q);
    return projectsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Project));
  } catch (error) {
    console.error('Error getting projects by category:', error);
    throw error;
  }
};

// Search projects by term
export const searchProjects = async (searchTerm: string): Promise<Project[]> => {
  try {
    // Note: Firestore doesn't support full-text search natively
    // This is a simple implementation that fetches all projects and filters client-side
    const projects = await getAllProjects();
    
    if (!searchTerm.trim()) return projects;
    
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    
    return projects.filter(project => 
      project.title.toLowerCase().includes(lowerCaseSearchTerm) ||
      project.description.toLowerCase().includes(lowerCaseSearchTerm) ||
      (project.longDescription?.toLowerCase().includes(lowerCaseSearchTerm)) ||
      project.technologies.some(tech => tech.toLowerCase().includes(lowerCaseSearchTerm)) ||
      project.tags.some(tag => tag.toLowerCase().includes(lowerCaseSearchTerm))
    );
  } catch (error) {
    console.error('Error searching projects:', error);
    throw error;
  }
};

// Get recent projects
export const getRecentProjects = async (count: number = 4): Promise<Project[]> => {
  try {
    const q = query(
      collection(db, PROJECTS_COLLECTION),
      orderBy("createdAt", "desc"),
      limit(count)
    );
    const projectsSnapshot = await getDocs(q);
    return projectsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Project));
  } catch (error) {
    console.error('Error getting recent projects:', error);
    throw error;
  }
};
