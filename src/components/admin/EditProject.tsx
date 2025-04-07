
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import ProjectForm from './ProjectForm';
import { Project, ProjectFormValues } from '@/models/Project';
import { getProjectById, updateProject } from '@/services/projectService';
import { motion } from 'framer-motion';

const EditProject = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingProject, setIsLoadingProject] = useState(true);
  
  useEffect(() => {
    const fetchProject = () => {
      try {
        setIsLoadingProject(true);
        if (!id) return;
        
        const projectId = parseInt(id, 10);
        const projectData = getProjectById(projectId);
        
        if (projectData) {
          setProject(projectData);
        } else {
          toast.error('Project not found');
          navigate('/admin');
        }
      } catch (error) {
        console.error('Failed to fetch project:', error);
        toast.error('Failed to load project details');
        navigate('/admin');
      } finally {
        setIsLoadingProject(false);
      }
    };
    
    fetchProject();
  }, [id, navigate]);
  
  const handleSubmit = async (data: ProjectFormValues) => {
    setIsLoading(true);
    try {
      if (!id) return;
      
      const projectId = parseInt(id, 10);
      await updateProject(projectId, data);
      toast.success('Project updated successfully!');
      navigate('/admin');
    } catch (error) {
      console.error('Failed to update project:', error);
      toast.error('Failed to update project. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/admin')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {isLoadingProject ? (
              <Skeleton className="h-8 w-52" />
            ) : (
              `Edit Project: ${project?.title}`
            )}
          </h1>
          <p className="text-muted-foreground">
            {isLoadingProject ? (
              <Skeleton className="h-4 w-40 mt-1" />
            ) : (
              'Update project details and information'
            )}
          </p>
        </div>
      </div>
      
      {isLoadingProject ? (
        <div className="space-y-4">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-10 w-32 ml-auto" />
        </div>
      ) : (
        <ProjectForm 
          initialValues={project || undefined} 
          onSubmit={handleSubmit} 
          isLoading={isLoading}
        />
      )}
    </motion.div>
  );
};

export default EditProject;
