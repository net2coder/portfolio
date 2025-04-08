
import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Star, 
  PlusCircle, 
  Search, 
  Filter,
  FileSymlink,
  Eye,
  Check,
  X,
  AlertTriangle,
  Laptop
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/models/Project';
import { getAllProjects, deleteProject } from '@/services/projectService';

const ProjectsManager = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);
  
  // Get unique categories
  const categories = ['all', ...Array.from(new Set(projects.map(project => project.category)))];
  
  // Load projects
  useEffect(() => {
    const loadProjects = async () => {
      try {
        setIsLoading(true);
        const projectsData = await getAllProjects();
        setProjects(projectsData);
      } catch (error) {
        console.error('Failed to load projects:', error);
        toast.error('Failed to load projects');
      } finally {
        setIsLoading(false);
      }
    };
    
    loadProjects();
  }, []);
  
  // Filter projects based on search term and category
  const filteredProjects = projects.filter(project => {
    const matchesSearch = (
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (project.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ?? false)
    );
    
    const matchesCategory = categoryFilter === 'all' || project.category === categoryFilter;
    const matchesFeatured = showFeaturedOnly ? project.featured : true;
    
    return matchesSearch && matchesCategory && matchesFeatured;
  });
  
  // Handle project deletion
  const confirmDeleteProject = (id: string) => {
    setProjectToDelete(id);
  };
  
  const handleDeleteConfirmed = useCallback(() => {
    if (projectToDelete === null) return;
    
    try {
      deleteProject(projectToDelete);
      setProjects(projects.filter(project => project.id !== projectToDelete));
      toast.success('Project deleted successfully');
    } catch (error) {
      console.error('Failed to delete project:', error);
      toast.error('Failed to delete project');
    } finally {
      setProjectToDelete(null);
    }
  }, [projectToDelete, projects]);

  // Animation variants
  const containerAnimation = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };
  
  const tableAnimation = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.05
      }
    }
  };
  
  const tableRowAnimation = {
    hidden: { opacity: 0, y: 10 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };
  
  return (
    <motion.div 
      className="space-y-6"
      variants={containerAnimation}
      initial="hidden"
      animate="show"
    >
      <motion.div 
        variants={itemAnimation}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <motion.div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">
            Manage your portfolio projects here
          </p>
        </motion.div>
        
        <Button asChild className="shrink-0 bg-primary hover:bg-primary/90">
          <Link to="/admin/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Project
          </Link>
        </Button>
      </motion.div>
      
      <motion.div variants={itemAnimation}>
        <Card className="border-border/40 shadow-sm overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Laptop className="h-5 w-5 text-primary" />
              All Projects
            </CardTitle>
            <CardDescription>
              You have {projects.length} projects in your portfolio
            </CardDescription>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  className="pl-8 border-border/40 focus-visible:ring-primary"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex gap-2">
                <Select
                  value={categoryFilter}
                  onValueChange={setCategoryFilter}
                >
                  <SelectTrigger className="w-full sm:w-[180px] border-border/40 focus:ring-primary">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Button 
                  variant={showFeaturedOnly ? "default" : "outline"} 
                  size="icon"
                  className={`border-border/40 ${showFeaturedOnly ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10 hover:text-primary hover:border-primary/30'}`}
                  onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
                  title={showFeaturedOnly ? "Showing featured only" : "Show all projects"}
                >
                  <Star className={`h-4 w-4 ${showFeaturedOnly ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : filteredProjects.length === 0 ? (
              <motion.div 
                variants={itemAnimation}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="rounded-full bg-muted p-3 mb-4">
                  <Search className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium">No projects found</h3>
                <p className="text-muted-foreground mt-1 max-w-md">
                  {searchTerm || categoryFilter !== 'all' || showFeaturedOnly
                    ? "Try adjusting your search or filter to find what you're looking for."
                    : "You haven't created any projects yet. Create your first project to get started."}
                </p>
                {(!searchTerm && categoryFilter === 'all' && !showFeaturedOnly) && (
                  <Button asChild className="mt-4 bg-primary hover:bg-primary/90">
                    <Link to="/admin/create">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Create Project
                    </Link>
                  </Button>
                )}
              </motion.div>
            ) : (
              <div className="overflow-x-auto">
                <motion.div
                  variants={tableAnimation}
                  className="rounded-md border border-border/40 overflow-hidden"
                >
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50 hover:bg-muted/70">
                        <TableHead className="font-medium">Title</TableHead>
                        <TableHead className="hidden md:table-cell font-medium">Category</TableHead>
                        <TableHead className="hidden md:table-cell font-medium">Status</TableHead>
                        <TableHead className="hidden md:table-cell font-medium">Created</TableHead>
                        <TableHead className="text-right font-medium">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <AnimatePresence mode="wait">
                        {filteredProjects.map(project => (
                          <motion.tr 
                            key={project.id}
                            variants={tableRowAnimation}
                            initial="hidden"
                            animate="show"
                            exit={{ opacity: 0, height: 0 }}
                            className="hover:bg-muted/30 group"
                          >
                            <TableCell className="p-3">
                              <div className="flex items-center gap-3">
                                {project.image ? (
                                  <div className="h-12 w-12 rounded-md overflow-hidden bg-muted">
                                    <img 
                                      src={project.image} 
                                      alt={project.title}
                                      className="h-full w-full object-cover"
                                      onError={(e) => {
                                        (e.target as HTMLImageElement).src = "/placeholder.svg";
                                      }}
                                    />
                                  </div>
                                ) : (
                                  <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center">
                                    <span className="text-muted-foreground text-xs">No img</span>
                                  </div>
                                )}
                                <div>
                                  <div className="font-medium flex items-center gap-2">
                                    {project.title}
                                    {project.featured && (
                                      <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                                    )}
                                  </div>
                                  <div className="text-sm text-muted-foreground line-clamp-1 md:hidden">
                                    {project.category}
                                  </div>
                                  {project.tags && project.tags.length > 0 && (
                                    <div className="hidden md:flex gap-1 mt-1 flex-wrap max-w-[200px]">
                                      {project.tags.slice(0, 2).map((tag, index) => (
                                        <Badge key={index} variant="outline" className="text-xs px-1 py-0 h-5 border-primary/30 bg-primary/5 hover:bg-primary/10">
                                          {tag}
                                        </Badge>
                                      ))}
                                      {project.tags.length > 2 && (
                                        <Badge variant="outline" className="text-xs px-1 py-0 h-5 border-muted/40 bg-muted/20">
                                          +{project.tags.length - 2}
                                        </Badge>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">
                              <Badge variant="secondary" className="bg-muted/50 hover:bg-muted/70 text-foreground">
                                {project.category}
                              </Badge>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">
                              <Badge variant={project.featured ? "default" : "outline"} className={
                                project.featured 
                                  ? "bg-primary/20 text-primary hover:bg-primary/30 border-primary/30" 
                                  : "border-muted-foreground/30"
                              }>
                                {project.featured ? "Featured" : "Regular"}
                              </Badge>
                            </TableCell>
                            <TableCell className="hidden md:table-cell text-muted-foreground">
                              {new Date(project.createdAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell className="text-right p-2">
                              <div className="flex justify-end items-center space-x-1">
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  asChild
                                  className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
                                >
                                  <Link to={`/projects/${project.id}`} target="_blank">
                                    <Eye className="h-4 w-4" />
                                    <span className="sr-only">View project</span>
                                  </Link>
                                </Button>
                                
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  asChild
                                  className="h-8 w-8 text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10"
                                >
                                  <Link to={`/admin/edit/${project.id}`}>
                                    <Edit className="h-4 w-4" />
                                    <span className="sr-only">Edit project</span>
                                  </Link>
                                </Button>
                                
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-muted-foreground hover:text-red-500 hover:bg-red-500/10"
                                  onClick={() => confirmDeleteProject(project.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                  <span className="sr-only">Delete project</span>
                                </Button>
                              </div>
                            </TableCell>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </TableBody>
                  </Table>
                </motion.div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
      
      <AlertDialog open={projectToDelete !== null} onOpenChange={() => setProjectToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Delete Project
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this project? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-border/40">Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive hover:bg-destructive/90" onClick={handleDeleteConfirmed}>
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
};

export default ProjectsManager;

