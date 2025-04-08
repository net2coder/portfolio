
import { collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc, query, where, serverTimestamp, setDoc } from "firebase/firestore";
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
    const projectsSnapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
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
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);
    
    // Format features, challenges, and solutions as arrays if they exist
    const featuresArray = projectData.features
      ? projectData.features.split('|').map(item => item.trim()).filter(item => item.length > 0)
      : [];
      
    const challengesArray = projectData.challenges
      ? projectData.challenges.split('|').map(item => item.trim()).filter(item => item.length > 0)
      : [];
      
    const solutionsArray = projectData.solutions
      ? projectData.solutions.split('|').map(item => item.trim()).filter(item => item.length > 0)
      : [];
    
    // Create the new project
    const timestamp = new Date().toISOString();
    const newProject = {
      ...projectData,
      technologies: technologiesArray,
      tags: tagsArray,
      features: featuresArray,
      challenges: challengesArray,
      solutions: solutionsArray,
      createdAt: timestamp,
      updatedAt: timestamp,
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
      
    // Format features, challenges, and solutions as arrays if they exist
    const featuresArray = projectData.features
      ? projectData.features.split('|').map(item => item.trim()).filter(item => item.length > 0)
      : [];
      
    const challengesArray = projectData.challenges
      ? projectData.challenges.split('|').map(item => item.trim()).filter(item => item.length > 0)
      : [];
      
    const solutionsArray = projectData.solutions
      ? projectData.solutions.split('|').map(item => item.trim()).filter(item => item.length > 0)
      : [];
    
    // Update the project
    const updatedProject = {
      ...projectData,
      technologies: technologiesArray,
      tags: tagsArray,
      features: featuresArray,
      challenges: challengesArray,
      solutions: solutionsArray,
      updatedAt: new Date().toISOString(),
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
      where("featured", "==", true)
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
