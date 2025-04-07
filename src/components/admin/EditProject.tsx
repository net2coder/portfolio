
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, Edit2 } from 'lucide-react';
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
          toast.error('Project not found', {
            description: 'The project you are trying to edit could not be found.',
          });
          navigate('/admin');
        }
      } catch (error) {
        console.error('Failed to fetch project:', error);
        toast.error('Failed to load project details', {
          description: 'There was an error retrieving the project information.',
        });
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
      toast.success('Project updated successfully!', {
        description: `Changes to "${data.title}" have been saved.`,
        action: {
          label: "View Projects",
          onClick: () => navigate('/admin'),
        },
      });
      navigate('/admin');
    } catch (error) {
      console.error('Failed to update project:', error);
      toast.error('Failed to update project. Please try again.', {
        description: 'There was an error processing your request.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Animation variants
  const pageAnimation = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  const skeletonAnimation = {
    initial: { opacity: 0.5 },
    animate: { 
      opacity: [0.5, 1, 0.5], 
      transition: {
        repeat: Infinity,
        duration: 1.5
      }
    }
  };
  
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageAnimation}
      className="space-y-6"
    >
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate('/admin')}
          className="hover:bg-primary/10 hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Edit2 className="h-5 w-5 text-primary" />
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
        <motion.div 
          variants={skeletonAnimation}
          initial="initial"
          animate="animate"
          className="space-y-4"
        >
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-40 w-full" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-10 w-32 ml-auto" />
        </motion.div>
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
