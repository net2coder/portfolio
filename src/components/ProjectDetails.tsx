
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjectById } from '@/services/projectService';
import { Project } from '@/models/Project';
import { ArrowLeft, Github, ExternalLink, Calendar, Tag, Code, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import ProjectGallery from './ProjectGallery';

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      if (!id) return;

      try {
        setIsLoading(true);
        const projectData = await getProjectById(id);
        
        if (projectData) {
          setProject(projectData);
        } else {
          setError('Project not found');
        }
      } catch (err) {
        console.error('Failed to fetch project details:', err);
        setError('Failed to load project details. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  if (isLoading) {
    return (
      <section className="min-h-screen py-20 px-6 md:px-12 lg:px-24 pt-32">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center mb-6">
            <Skeleton className="h-10 w-10 rounded-full mr-2" />
            <Skeleton className="h-8 w-40" />
          </div>
          
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          
          <div className="aspect-video w-full mb-8">
            <Skeleton className="h-full w-full rounded-lg" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <Skeleton className="h-4 w-full mb-3" />
              <Skeleton className="h-4 w-full mb-3" />
              <Skeleton className="h-4 w-3/4 mb-6" />
              
              <Skeleton className="h-6 w-32 mb-3" />
              <div className="mb-6">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-4 w-full mb-2" />
                ))}
              </div>
              
              <Skeleton className="h-6 w-32 mb-3" />
              <div className="mb-6">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-4 w-full mb-2" />
                ))}
              </div>
            </div>
            
            <div>
              <Skeleton className="h-6 w-32 mb-3" />
              <div className="mb-6">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-8 w-full mb-2 rounded" />
                ))}
              </div>
              
              <Skeleton className="h-6 w-32 mb-3" />
              <div className="grid grid-cols-2 gap-2 mb-6">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="h-6 rounded" />
                ))}
              </div>
              
              <div className="flex gap-3 mb-6">
                <Skeleton className="h-10 w-24 rounded" />
                <Skeleton className="h-10 w-24 rounded" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !project) {
    return (
      <section className="min-h-screen py-20 px-6 md:px-12 lg:px-24 pt-32">
        <div className="max-w-5xl mx-auto text-center">
          <AlertTriangle size={48} className="mx-auto text-red-500 mb-4" />
          <h1 className="text-3xl font-bold mb-4 text-portfolio-white">{error || 'Project not found'}</h1>
          <p className="text-portfolio-slate mb-8">We couldn't load the project you're looking for.</p>
          <Button asChild>
            <Link to="/projects">
              <ArrowLeft className="mr-2" size={16} />
              Back to Projects
            </Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen py-20 px-6 md:px-12 lg:px-24 pt-32">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
          <Button variant="ghost" className="mb-4 sm:mb-0 self-start" asChild>
            <Link to="/projects" className="flex items-center text-portfolio-slate hover:text-portfolio-primary">
              <ArrowLeft size={16} className="mr-1" />
              Back to Projects
            </Link>
          </Button>
          
          {project.category && (
            <Badge variant="outline" className="border-portfolio-primary/30 text-portfolio-primary bg-portfolio-primary/5">
              {project.category}
            </Badge>
          )}
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-portfolio-white">{project.title}</h1>
        
        <p className="text-xl text-portfolio-slate mb-8">{project.description}</p>
        
        <ProjectGallery project={project} />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="md:col-span-2">
            {project.longDescription && (
              <div className="prose prose-invert max-w-none mb-8">
                <p className="text-portfolio-slate whitespace-pre-line">{project.longDescription}</p>
              </div>
            )}
            
            {project.features && project.features.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-3 text-portfolio-white flex items-center">
                  <CheckCircle size={18} className="text-portfolio-primary mr-2" />
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-portfolio-primary mr-2 mt-1">▹</span>
                      <span className="text-portfolio-slate">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {project.challenges && project.challenges.length > 0 && project.solutions && project.solutions.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-3 text-portfolio-white flex items-center">
                    <AlertTriangle size={18} className="text-amber-400 mr-2" />
                    Challenges
                  </h3>
                  <ul className="space-y-2">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-amber-400 mr-2 mt-1">▹</span>
                        <span className="text-portfolio-slate">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-3 text-portfolio-white flex items-center">
                    <CheckCircle size={18} className="text-green-400 mr-2" />
                    Solutions
                  </h3>
                  <ul className="space-y-2">
                    {project.solutions.map((solution, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-400 mr-2 mt-1">▹</span>
                        <span className="text-portfolio-slate">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            
            {project.testimonial && (
              <div className="bg-portfolio-backgroundLight p-6 rounded-lg border border-portfolio-primary/20 mb-8">
                <blockquote className="text-portfolio-slate italic relative">
                  <span className="text-4xl text-portfolio-primary absolute top-0 left-0 -mt-4 -ml-2">"</span>
                  {project.testimonial}
                  <span className="text-4xl text-portfolio-primary absolute bottom-0 right-0 -mb-8">"</span>
                </blockquote>
                {project.clientName && (
                  <div className="mt-4 text-right">
                    <p className="text-portfolio-primary">— {project.clientName}</p>
                    {project.clientIndustry && (
                      <p className="text-sm text-portfolio-slate">{project.clientIndustry}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="space-y-6">
            <div className="bg-portfolio-backgroundLight p-6 rounded-lg">
              <h3 className="text-lg font-bold mb-4 text-portfolio-white">Project Details</h3>
              
              <div className="space-y-4">
                {project.timeline && (
                  <div className="flex items-start">
                    <Calendar size={18} className="text-portfolio-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-mono text-sm text-portfolio-primary">Timeline</p>
                      <p className="text-portfolio-slate">{project.timeline}</p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-start">
                  <Tag size={18} className="text-portfolio-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-mono text-sm text-portfolio-primary">Category</p>
                    <p className="text-portfolio-slate">{project.category}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Calendar size={18} className="text-portfolio-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-mono text-sm text-portfolio-primary">Completed</p>
                    <p className="text-portfolio-slate">{new Date(project.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                
                {project.team && project.team.length > 0 && (
                  <div className="flex items-start">
                    <Code size={18} className="text-portfolio-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-mono text-sm text-portfolio-primary">Team</p>
                      <p className="text-portfolio-slate">{project.team.join(', ')}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-3 text-portfolio-white">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <Badge key={index} variant="outline" className="border-portfolio-primary/30 bg-portfolio-primary/5">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-3 text-portfolio-white">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="border-gray-500">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="flex gap-3">
              {project.github && (
                <Button variant="outline" className="flex-1" asChild>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github size={16} className="mr-2" />
                    Code
                  </a>
                </Button>
              )}
              {project.external && (
                <Button className="flex-1 bg-portfolio-primary text-portfolio-background hover:bg-portfolio-primary/80" asChild>
                  <a href={project.external} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} className="mr-2" />
                    Visit
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
        
        <Separator className="my-12 bg-portfolio-slate/20" />
        
        <div className="flex justify-between items-center">
          <Button variant="ghost" className="text-portfolio-slate hover:text-portfolio-primary" asChild>
            <Link to="/projects">
              <ArrowLeft size={16} className="mr-2" />
              All Projects
            </Link>
          </Button>
          
          <Button variant="ghost" className="text-portfolio-slate hover:text-portfolio-primary" asChild>
            <Link to="/contact">
              Contact Me
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
