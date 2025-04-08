
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Project } from '@/models/Project';
import { getFeaturedProjects } from '@/services/projectService';
import { Skeleton } from "@/components/ui/skeleton";

const ProjectsOverview = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Add a small delay to ensure the animation works properly
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setIsLoading(true);
        const projects = await getFeaturedProjects();
        setFeaturedProjects(projects);
      } catch (err) {
        console.error("Failed to load featured projects:", err);
        setError("Failed to load featured projects. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProjects();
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

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="bg-portfolio-backgroundLight border-portfolio-backgroundLight h-full flex flex-col">
              <div className="aspect-video w-full overflow-hidden">
                <Skeleton className="h-full w-full" />
              </div>
              <CardHeader>
                <Skeleton className="h-6 w-3/4 mb-2" />
              </CardHeader>
              <CardContent className="flex-grow">
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6 mb-2" />
                <Skeleton className="h-4 w-4/6" />
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <Skeleton className="h-8 w-8 rounded-full" />
                </div>
                <Skeleton className="h-8 w-20" />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-500 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      ) : (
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
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/placeholder.svg";
                    }}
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
                  {project.github && (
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
                  )}
                  {project.external && (
                    <Button variant="ghost" size="icon" asChild>
                      <a 
                        href={project.external} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label={`View live demo of ${project.title}`}
                      >
                        <ExternalLink className="text-portfolio-primary" size={20} />
                      </a>
                    </Button>
                  )}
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
      )}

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
