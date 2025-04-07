
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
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
      toast.success('Project created successfully!');
      navigate('/admin');
    } catch (error) {
      console.error('Failed to create project:', error);
      toast.error('Failed to create project. Please try again.');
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
          <h1 className="text-2xl font-bold tracking-tight">Create Project</h1>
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
