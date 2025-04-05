
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// This is the project data structure
interface ProjectData {
  id: number;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  github: string;
  demo: string;
  technologies: string[];
  features?: string[];
  challenges?: string[];
  solutions?: string[];
}

// Extended project data for the detailed view
const projectsData: ProjectData[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with product search, cart management, and payment processing.",
    longDescription: "A comprehensive e-commerce solution built with React, Node.js, and MongoDB. This platform provides a seamless shopping experience with advanced features like real-time product search, user authentication, shopping cart management, secure checkout with Stripe integration, and order tracking.",
    image: "https://images.unsplash.com/photo-1633174524827-db00a6b7bc74?auto=format&fit=crop&w=800&q=60",
    github: "https://github.com/net2coder/ecommerce-platform",
    demo: "https://ecommerce-demo.net2coder.dev",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe", "Redux", "JWT"],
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
    ]
  },
  {
    id: 2,
    title: "Project Management Dashboard",
    description: "A comprehensive project management tool with Kanban boards, Gantt charts, and team collaboration tools.",
    longDescription: "A feature-rich project management application built with Next.js, TypeScript, GraphQL, and PostgreSQL. This dashboard helps teams track projects, manage tasks, visualize timelines, and collaborate effectively with features like drag-and-drop task management, real-time updates, and detailed reporting.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=60",
    github: "https://github.com/net2coder/project-dashboard",
    demo: "https://pm-dashboard.net2coder.dev",
    technologies: ["Next.js", "TypeScript", "GraphQL", "PostgreSQL", "Docker", "React DnD", "Jest"],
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
    ]
  },
  {
    id: 3,
    title: "Weather App",
    description: "A React-based weather application that provides current weather and forecasts using the OpenWeatherMap API.",
    longDescription: "A modern weather application built with React that delivers accurate weather information and forecasts for any location worldwide. The app uses the OpenWeatherMap API to fetch real-time weather data and presents it in an intuitive, user-friendly interface with beautiful visualizations and animations.",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=60",
    github: "https://github.com/net2coder/weather-app",
    demo: "https://weather.net2coder.dev",
    technologies: ["React", "Tailwind CSS", "OpenWeatherMap API", "Geolocation API", "React Query"],
    features: [
      "Current weather conditions with visual indicators",
      "5-day weather forecast with hourly breakdowns",
      "Location-based weather using browser geolocation",
      "Search for weather by city, postal code, or coordinates",
      "Weather maps for precipitation, temperature, and wind",
      "Weather alerts and notifications",
      "Unit conversion (metric/imperial)"
    ],
    challenges: [
      "Handling API rate limits and response caching",
      "Creating intuitive visualizations for weather data",
      "Implementing accurate geolocation with fallbacks",
      "Building a responsive design for all device sizes"
    ],
    solutions: [
      "Used React Query for efficient data fetching and caching",
      "Created custom SVG components for weather visualizations",
      "Implemented progressive enhancement for geolocation features",
      "Used Tailwind CSS for responsive design system"
    ]
  },
  {
    id: 4,
    title: "Blog Platform",
    description: "A blogging platform with rich text editing, comments, likes, and user profiles.",
    longDescription: "A feature-complete blogging platform that enables writers to create, publish, and share their content with a global audience. Built with modern web technologies, the platform offers a rich text editor, comment system, social interactions, and comprehensive user profiles to foster community engagement.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=60",
    github: "https://github.com/net2coder/blog-platform",
    demo: "https://blog.net2coder.dev",
    technologies: ["React", "Firebase", "Tailwind CSS", "Draft.js", "Authentication", "Cloud Storage"],
    features: [
      "Rich text editing with formatting options",
      "Image and file uploads",
      "Comments and nested replies",
      "Like and bookmark functionality",
      "User profiles and author pages",
      "Categories and tags for content organization",
      "Search functionality with filters"
    ],
    challenges: [
      "Building a reliable rich text editor with custom features",
      "Implementing a scalable comment system with nested replies",
      "Creating an efficient content delivery system",
      "Designing an intuitive user experience for writers and readers"
    ],
    solutions: [
      "Integrated Draft.js with custom plugins for rich text editing",
      "Used recursive components for nested comment threads",
      "Implemented lazy loading and pagination for content delivery",
      "Conducted user testing to refine the platform's usability"
    ]
  }
];

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isVisible, setIsVisible] = useState(false);
  const projectId = id ? parseInt(id, 10) : 0;
  const project = projectsData.find(p => p.id === projectId);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="mb-8 text-portfolio-slate">The project you're looking for doesn't exist.</p>
        <Button asChild>
          <Link to="/projects">Back to Projects</Link>
        </Button>
      </div>
    );
  }

  return (
    <section className="min-h-screen py-20 px-6 md:px-16 lg:px-24 pt-32">
      <div className="max-w-4xl mx-auto">
        <Link 
          to="/projects" 
          className="flex items-center text-portfolio-primary mb-8 hover:opacity-80 transition-opacity"
        >
          <ArrowLeft size={20} className="mr-2" />
          <span className="font-mono">Back to Projects</span>
        </Link>

        <div 
          className={cn(
            "opacity-0 transform translate-y-8 transition-all duration-500",
            isVisible && "opacity-100 translate-y-0"
          )}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-portfolio-white mb-8">{project.title}</h1>
          
          <div className="relative w-full h-64 md:h-96 mb-8 overflow-hidden rounded-lg">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-portfolio-background/30"></div>
          </div>

          <div className="flex flex-wrap gap-4 mb-8">
            {project.technologies.map((tech, index) => (
              <span 
                key={index} 
                className="bg-portfolio-backgroundLight px-3 py-1 rounded-full text-sm font-mono text-portfolio-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-4 mb-12">
            <Button
              variant="outline"
              className="flex items-center border-portfolio-primary text-portfolio-primary hover:bg-portfolio-primary/10"
              asChild
            >
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github size={18} className="mr-2" />
                View Code
              </a>
            </Button>
            <Button
              className="flex items-center bg-portfolio-primary text-portfolio-background hover:bg-portfolio-primary/90"
              asChild
            >
              <a href={project.demo} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={18} className="mr-2" />
                Live Demo
              </a>
            </Button>
          </div>

          <div className="prose prose-invert max-w-none mb-12">
            <h2 className="text-xl md:text-2xl font-bold text-portfolio-white mb-4">Overview</h2>
            <p className="text-portfolio-slate mb-8">{project.longDescription}</p>

            {project.features && (
              <>
                <h2 className="text-xl md:text-2xl font-bold text-portfolio-white mb-4">Key Features</h2>
                <ul className="list-disc pl-5 mb-8 text-portfolio-slate">
                  {project.features.map((feature, index) => (
                    <li key={index} className="mb-2">{feature}</li>
                  ))}
                </ul>
              </>
            )}

            {project.challenges && project.solutions && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-portfolio-white mb-4">Challenges</h2>
                  <ul className="list-disc pl-5 text-portfolio-slate">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="mb-2">{challenge}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-portfolio-white mb-4">Solutions</h2>
                  <ul className="list-disc pl-5 text-portfolio-slate">
                    {project.solutions.map((solution, index) => (
                      <li key={index} className="mb-2">{solution}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
