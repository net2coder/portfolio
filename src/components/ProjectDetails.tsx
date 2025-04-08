
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Project } from '@/models/Project';
import { getProjectById } from '@/services/projectService';
import { Skeleton } from "@/components/ui/skeleton";

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isVisible, setIsVisible] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loadProjectDetails = async () => {
      if (!id) {
        setError("Project ID is missing");
        setIsLoading(false);
        return;
      }
      
      try {
        setIsLoading(true);
        const projectData = await getProjectById(id);
        
        if (projectData) {
          setProject(projectData);
        } else {
          setError("Project not found");
        }
      } catch (err) {
        console.error("Failed to load project details:", err);
        setError("Failed to load project details. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };
    
    loadProjectDetails();
  }, [id]);

  if (isLoading) {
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
          
          <div className="space-y-8">
            <Skeleton className="h-10 w-3/4" />
            
            <div className="relative w-full h-64 md:h-96 mb-8">
              <Skeleton className="h-full w-full rounded-lg" />
            </div>
            
            <div className="flex flex-wrap gap-4 mb-8">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-8 w-24 rounded-full" />
              ))}
            </div>
            
            <div className="flex gap-4 mb-12">
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-10 w-32" />
            </div>
            
            <div className="space-y-6">
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-5/6" />
            </div>
            
            <div className="space-y-6">
              <Skeleton className="h-8 w-32" />
              <div className="space-y-2">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-5 w-full" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="mb-8 text-portfolio-slate">{error || "The project you're looking for doesn't exist."}</p>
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
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/placeholder.svg";
              }}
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
            {project.github && (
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
            )}
            {project.external && (
              <Button
                className="flex items-center bg-portfolio-primary text-portfolio-background hover:bg-portfolio-primary/90"
                asChild
              >
                <a href={project.external} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={18} className="mr-2" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>

          <div className="prose prose-invert max-w-none mb-12">
            <h2 className="text-xl md:text-2xl font-bold text-portfolio-white mb-4">Overview</h2>
            <p className="text-portfolio-slate mb-8">{project.longDescription || project.description}</p>

            {project.features && project.features.length > 0 && (
              <>
                <h2 className="text-xl md:text-2xl font-bold text-portfolio-white mb-4">Key Features</h2>
                <ul className="list-disc pl-5 mb-8 text-portfolio-slate">
                  {project.features.map((feature, index) => (
                    <li key={index} className="mb-2">{feature}</li>
                  ))}
                </ul>
              </>
            )}

            {project.challenges && project.solutions && 
             project.challenges.length > 0 && project.solutions.length > 0 && (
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
