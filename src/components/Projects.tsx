import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Folder, Filter, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Project } from '@/models/Project';
import { getFeaturedProjects, getAllProjects } from '@/services/projectService';
import { Skeleton } from "@/components/ui/skeleton";

// All available categories
const categories = ["All", "Frontend", "Backend", "Full Stack", "Mobile", "UI/UX", "DevOps"];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [otherProjects, setOtherProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setIsLoading(true);
        const [featured, all] = await Promise.all([
          getFeaturedProjects(),
          getAllProjects()
        ]);
        
        setFeaturedProjects(featured);
        
        // Filter out featured projects to get 'other' projects
        const nonFeaturedProjects = all.filter(
          project => !featured.some(fp => fp.id === project.id)
        );
        setOtherProjects(nonFeaturedProjects);
        setFilteredProjects(nonFeaturedProjects);
      } catch (err) {
        console.error("Failed to load projects:", err);
        setError("Failed to load projects. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProjects();
  }, []);

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredProjects(otherProjects);
    } else {
      setFilteredProjects(otherProjects.filter(project => project.category === selectedCategory));
    }
  }, [selectedCategory, otherProjects]);

  return (
    <section ref={sectionRef} className="min-h-screen py-20 px-6 md:px-16 lg:px-24 pt-32">
      <h2 className="section-heading">
        <span className="number">03.</span> Some Things I've Built
      </h2>

      <div className="space-y-24">
        {/* Featured Projects */}
        {isLoading ? (
          <div className="space-y-24">
            {[...Array(2)].map((_, index) => (
              <div 
                key={index} 
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
              >
                {/* Project Image Skeleton */}
                <div className="w-full md:w-7/12 h-64 md:h-80 relative">
                  <Skeleton className="w-full h-full rounded" />
                </div>
                
                {/* Project Info Skeleton */}
                <div className="w-full md:w-5/12 z-10">
                  <Skeleton className="h-4 w-32 mb-1" />
                  <Skeleton className="h-8 w-64 mb-4" />
                  
                  <Skeleton className="h-32 w-full rounded mb-4" />
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {[...Array(4)].map((_, i) => (
                      <Skeleton key={i} className="h-4 w-16" />
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <Skeleton className="h-6 w-6 rounded-full" />
                    <Skeleton className="h-6 w-6 rounded-full" />
                  </div>
                </div>
              </div>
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
              "space-y-24 opacity-0 transform translate-y-8 transition-all duration-500",
              isVisible && "opacity-100 translate-y-0"
            )}
          >
            {featuredProjects.map((project, index) => (
              <div 
                key={project.id} 
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
              >
                {/* Project Image */}
                <div className="w-full md:w-7/12 h-64 md:h-80 relative group">
                  <Link to={`/project/${project.id}`} className="block w-full h-full">
                    <div className="absolute inset-0 bg-portfolio-primary/20 group-hover:bg-transparent transition-all duration-300 z-10 rounded"></div>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover rounded"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/placeholder.svg";
                      }}
                    />
                  </Link>
                </div>
                
                {/* Project Info */}
                <div 
                  className={`w-full md:w-5/12 z-10 text-right ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}
                >
                  <p className="font-mono text-portfolio-primary text-sm mb-1">Featured Project</p>
                  <h3 className="text-2xl font-bold text-portfolio-white mb-4">
                    <Link to={`/project/${project.id}`} className="hover:text-portfolio-primary transition-colors">
                      {project.title}
                    </Link>
                  </h3>
                  
                  <div className="bg-portfolio-backgroundLight p-6 rounded shadow-xl mb-4">
                    <p className="text-portfolio-slate">{project.description}</p>
                  </div>
                  
                  <ul 
                    className={`flex flex-wrap gap-2 mb-4 text-sm ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}
                  >
                    {project.technologies.map((tech, techIndex) => (
                      <li key={techIndex} className="font-mono text-portfolio-slate">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  
                  <div className={`flex gap-4 ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover-effect"
                        aria-label={`GitHub repository for ${project.title}`}
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.external && (
                      <a 
                        href={project.external} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover-effect"
                        aria-label={`Live demo for ${project.title}`}
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Other Projects */}
        <div className="pt-16">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <h3 className="text-2xl font-bold text-portfolio-white mb-4 md:mb-0">Other Noteworthy Projects</h3>
            
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-portfolio-primary" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button 
                    key={category} 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "text-sm font-mono",
                      selectedCategory === category 
                        ? "text-portfolio-primary bg-portfolio-primary/10" 
                        : "text-portfolio-slate hover:text-portfolio-primary"
                    )}
                    disabled={isLoading}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-portfolio-backgroundLight rounded-md p-6 h-64">
                  <div className="flex justify-between items-center mb-6">
                    <Skeleton className="h-10 w-10 rounded" />
                    <div className="flex gap-4">
                      <Skeleton className="h-5 w-5 rounded-full" />
                      <Skeleton className="h-5 w-5 rounded-full" />
                    </div>
                  </div>
                  
                  <Skeleton className="h-7 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6 mb-4" />
                  
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {[...Array(3)].map((_, i) => (
                        <Skeleton key={i} className="h-3 w-14" />
                      ))}
                    </div>
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div 
              className={cn(
                "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 opacity-0 transform translate-y-8 transition-all duration-500",
                isVisible && "opacity-100 translate-y-0"
              )}
              style={{ transitionDelay: '200ms' }}
            >
              {filteredProjects.map((project) => (
                <div 
                  key={project.id} 
                  className="bg-portfolio-backgroundLight rounded-md p-6 flex flex-col h-full hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="flex justify-between items-center mb-6">
                    <Folder className="text-portfolio-primary" size={40} />
                    <div className="flex gap-4">
                      {project.github && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="hover-effect"
                          aria-label={`GitHub repository for ${project.title}`}
                        >
                          <Github size={20} />
                        </a>
                      )}
                      {project.external && (
                        <a 
                          href={project.external} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="hover-effect"
                          aria-label={`Live demo for ${project.title}`}
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-portfolio-white mb-2">
                    <Link to={`/project/${project.id}`} className="hover:text-portfolio-primary transition-colors">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-portfolio-slate mb-4 flex-grow">{project.description}</p>
                  
                  <div className="mt-auto">
                    <ul className="flex flex-wrap gap-2 text-xs text-portfolio-slate mb-4">
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
                        <li key={techIndex} className="font-mono">{tech}</li>
                      ))}
                    </ul>
                    <span className="text-xs font-mono text-portfolio-primary">{project.category}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {!isLoading && filteredProjects.length === 0 && (
            <div className="text-center py-12 text-portfolio-slate">
              No projects found in this category.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
