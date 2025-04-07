
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, FileUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProjectForm from './ProjectForm';
import { ProjectFormValues } from '@/models/Project';
import { createProject } from '@/services/projectService';
import { motion } from 'framer-motion';

const CreateProject = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = async (data: ProjectFormValues) => {
    setIsLoading(true);
    try {
      await createProject(data);
      toast.success('Project created successfully!', {
        description: `"${data.title}" has been added to your portfolio.`,
        action: {
          label: "View Projects",
          onClick: () => navigate('/admin'),
        },
      });
      navigate('/admin');
    } catch (error) {
      console.error('Failed to create project:', error);
      toast.error('Failed to create project. Please try again.', {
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
            <FileUp className="h-5 w-5 text-primary" />
            Create Project
          </h1>
          <p className="text-muted-foreground">
            Add a new project to your portfolio
          </p>
        </div>
      </div>
      
      <ProjectForm onSubmit={handleSubmit} isLoading={isLoading} />
    </motion.div>
  );
};

export default CreateProject;
