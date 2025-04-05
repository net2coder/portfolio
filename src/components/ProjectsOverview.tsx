
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

// Featured projects to display on the homepage
const featuredProjects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with product search, cart management, and payment processing.",
    image: "https://images.unsplash.com/photo-1633174524827-db00a6b7bc74?auto=format&fit=crop&w=800&q=60",
    github: "https://github.com/net2coder/ecommerce-platform",
    demo: "https://ecommerce-demo.net2coder.dev"
  },
  {
    id: 2,
    title: "Project Management Dashboard",
    description: "A comprehensive project management tool with Kanban boards, Gantt charts, and team collaboration tools.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=60",
    github: "https://github.com/net2coder/project-dashboard",
    demo: "https://pm-dashboard.net2coder.dev"
  },
  {
    id: 3,
    title: "Weather App",
    description: "A React-based weather application that provides current weather and forecasts using the OpenWeatherMap API.",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=60",
    github: "https://github.com/net2coder/weather-app",
    demo: "https://weather.net2coder.dev"
  },
  {
    id: 4,
    title: "Blog Platform",
    description: "A blogging platform with rich text editing, comments, likes, and user profiles.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=60",
    github: "https://github.com/net2coder/blog-platform",
    demo: "https://blog.net2coder.dev"
  }
];

const ProjectsOverview = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Add a small delay to ensure the animation works properly
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen py-20 px-6 md:px-16 lg:px-24 pt-32">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-portfolio-white mb-3">
          <span className="text-portfolio-primary">Portfolio</span> Projects
        </h2>
        <p className="text-portfolio-slate max-w-2xl">
          A showcase of some of my recent works and personal projects. Each project demonstrates different skills and technologies I've worked with.
        </p>
      </div>

      <div 
        className={cn(
          "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
          "opacity-0 transform translate-y-8 transition-all duration-500",
          isVisible && "opacity-100 translate-y-0"
        )}
      >
        {featuredProjects.map((project) => (
          <Card 
            key={project.id} 
            className="bg-portfolio-backgroundLight border-portfolio-backgroundLight hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col"
          >
            <div className="aspect-video w-full overflow-hidden">
              <Link to={`/project/${project.id}`}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </Link>
            </div>
            <CardHeader>
              <CardTitle className="text-portfolio-white">
                <Link to={`/project/${project.id}`} className="hover:text-portfolio-primary transition-colors">
                  {project.title}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription className="text-portfolio-slate text-sm">
                {project.description}
              </CardDescription>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" asChild>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="text-portfolio-primary" size={20} />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={`View live demo of ${project.title}`}
                  >
                    <ExternalLink className="text-portfolio-primary" size={20} />
                  </a>
                </Button>
              </div>
              <Button 
                variant="outline" 
                className="border-portfolio-primary text-portfolio-primary hover:bg-portfolio-primary/10" 
                asChild
              >
                <Link to={`/project/${project.id}`}>Details</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button 
          className="bg-transparent hover:bg-transparent text-portfolio-primary border border-portfolio-primary hover:shadow-[4px_4px_0px_0px_rgba(100,255,218,0.15)] transition duration-200 rounded px-6 py-3"
          asChild
        >
          <Link to="/projects">View All Projects</Link>
        </Button>
      </div>
    </section>
  );
};

export default ProjectsOverview;
