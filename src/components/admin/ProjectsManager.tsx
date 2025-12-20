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
  Edit, 
  Trash2, 
  Star, 
  PlusCircle, 
  Search, 
  Eye,
  AlertTriangle,
  Folder,
  Sparkles
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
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
  
  const categories = ['all', ...Array.from(new Set(projects.map(project => project.category)))];
  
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
  
  const confirmDeleteProject = (id: string) => {
    setProjectToDelete(id);
  };
  
  const handleDeleteConfirmed = useCallback(() => {
    if (projectToDelete === null) return;
    
    try {
      deleteProject(projectToDelete);
      setProjects(projects.filter(project => project.id !== projectToDelete));
      toast.success('Project deleted successfully', {
        description: 'The project has been permanently removed.',
      });
    } catch (error) {
      console.error('Failed to delete project:', error);
      toast.error('Failed to delete project');
    } finally {
      setProjectToDelete(null);
    }
  }, [projectToDelete, projects]);

  const containerAnimation = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };
  
  const itemAnimation = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24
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
      {/* Header Section */}
      <motion.div 
        variants={itemAnimation}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Folder className="h-6 w-6 text-primary" />
            Projects
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your portfolio projects
          </p>
        </div>
        
        <Button 
          asChild 
          className="shrink-0 admin-gradient-bg hover:opacity-90 shadow-md shadow-primary/20 rounded-xl h-11 px-5 font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
        >
          <Link to="/admin/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Project
          </Link>
        </Button>
      </motion.div>
      
      {/* Main Card */}
      <motion.div variants={itemAnimation}>
        <Card className="admin-card overflow-hidden">
          <CardHeader className="border-b border-border/50 bg-muted/20">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Sparkles className="h-5 w-5 text-primary" />
                  All Projects
                </CardTitle>
                <CardDescription className="mt-1">
                  {projects.length} project{projects.length !== 1 ? 's' : ''} in your portfolio
                </CardDescription>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search projects..."
                    className="pl-9 w-full sm:w-64 rounded-xl border-border/60 focus-visible:ring-primary/30"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Select
                    value={categoryFilter}
                    onValueChange={setCategoryFilter}
                  >
                    <SelectTrigger className="w-full sm:w-44 rounded-xl border-border/60 focus:ring-primary/30">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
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
                    className={`rounded-xl border-border/60 transition-all duration-300 ${
                      showFeaturedOnly 
                        ? 'admin-gradient-bg shadow-md shadow-primary/20' 
                        : 'hover:bg-amber-500/10 hover:text-amber-500 hover:border-amber-500/30'
                    }`}
                    onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
                    title={showFeaturedOnly ? "Showing featured only" : "Show all projects"}
                  >
                    <Star className={`h-4 w-4 ${showFeaturedOnly ? 'fill-current' : ''}`} />
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="h-10 w-10 rounded-xl admin-gradient-bg flex items-center justify-center animate-pulse shadow-lg shadow-primary/30">
                  <Sparkles className="h-5 w-5 text-primary-foreground" />
                </div>
                <p className="text-muted-foreground mt-4 font-medium">Loading projects...</p>
              </div>
            ) : filteredProjects.length === 0 ? (
              <motion.div 
                variants={itemAnimation}
                className="flex flex-col items-center justify-center py-16 text-center px-4"
              >
                <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                  <Search className="h-7 w-7 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold">No projects found</h3>
                <p className="text-muted-foreground mt-2 max-w-sm">
                  {searchTerm || categoryFilter !== 'all' || showFeaturedOnly
                    ? "Try adjusting your search or filters."
                    : "Create your first project to get started."}
                </p>
                {(!searchTerm && categoryFilter === 'all' && !showFeaturedOnly) && (
                  <Button 
                    asChild 
                    className="mt-6 admin-gradient-bg hover:opacity-90 shadow-md shadow-primary/20 rounded-xl px-6 transition-all duration-300"
                  >
                    <Link to="/admin/create">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Create Project
                    </Link>
                  </Button>
                )}
              </motion.div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30 hover:bg-muted/40 border-b border-border/50">
                      <TableHead className="font-semibold text-xs uppercase tracking-wider text-muted-foreground py-4">Project</TableHead>
                      <TableHead className="hidden md:table-cell font-semibold text-xs uppercase tracking-wider text-muted-foreground">Category</TableHead>
                      <TableHead className="hidden md:table-cell font-semibold text-xs uppercase tracking-wider text-muted-foreground">Status</TableHead>
                      <TableHead className="hidden lg:table-cell font-semibold text-xs uppercase tracking-wider text-muted-foreground">Created</TableHead>
                      <TableHead className="text-right font-semibold text-xs uppercase tracking-wider text-muted-foreground">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence mode="popLayout">
                      {filteredProjects.map((project, index) => (
                        <motion.tr 
                          key={project.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ delay: index * 0.03 }}
                          className="group hover:bg-muted/20 border-b border-border/30 transition-colors duration-200"
                        >
                          <TableCell className="py-4">
                            <div className="flex items-center gap-4">
                              {project.image ? (
                                <div className="h-14 w-14 rounded-xl overflow-hidden bg-muted shadow-sm ring-1 ring-border/50">
                                  <img 
                                    src={project.image} 
                                    alt={project.title}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).src = "/placeholder.svg";
                                    }}
                                  />
                                </div>
                              ) : (
                                <div className="h-14 w-14 rounded-xl bg-muted flex items-center justify-center ring-1 ring-border/50">
                                  <Folder className="h-6 w-6 text-muted-foreground" />
                                </div>
                              )}
                              <div className="min-w-0">
                                <div className="font-semibold flex items-center gap-2 text-foreground">
                                  <span className="truncate">{project.title}</span>
                                  {project.featured && (
                                    <Star className="h-4 w-4 text-amber-400 fill-amber-400 flex-shrink-0" />
                                  )}
                                </div>
                                <div className="text-sm text-muted-foreground line-clamp-1 md:hidden mt-0.5">
                                  {project.category}
                                </div>
                                {project.tags && project.tags.length > 0 && (
                                  <div className="hidden md:flex gap-1.5 mt-2 flex-wrap max-w-[240px]">
                                    {project.tags.slice(0, 2).map((tag, idx) => (
                                      <Badge 
                                        key={idx} 
                                        variant="secondary" 
                                        className="text-xs px-2 py-0.5 rounded-md bg-primary/10 text-primary border-0 font-medium"
                                      >
                                        {tag}
                                      </Badge>
                                    ))}
                                    {project.tags.length > 2 && (
                                      <Badge 
                                        variant="secondary" 
                                        className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground border-0"
                                      >
                                        +{project.tags.length - 2}
                                      </Badge>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge variant="secondary" className="rounded-lg bg-muted/60 text-foreground font-medium px-3">
                              {project.category}
                            </Badge>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge 
                              className={`rounded-lg px-3 font-medium ${
                                project.featured 
                                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-0' 
                                  : 'bg-muted/60 text-muted-foreground border-0'
                              }`}
                            >
                              {project.featured ? "Featured" : "Regular"}
                            </Badge>
                          </TableCell>
                          <TableCell className="hidden lg:table-cell text-muted-foreground text-sm">
                            {new Date(project.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end items-center gap-1">
                              <Button 
                                variant="ghost" 
                                size="icon"
                                asChild
                                className="h-9 w-9 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                              >
                                <Link to={`/projects/${project.id}`} target="_blank">
                                  <Eye className="h-4 w-4" />
                                </Link>
                              </Button>
                              
                              <Button 
                                variant="ghost" 
                                size="icon"
                                asChild
                                className="h-9 w-9 rounded-lg text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10 transition-all duration-200"
                              >
                                <Link to={`/admin/edit/${project.id}`}>
                                  <Edit className="h-4 w-4" />
                                </Link>
                              </Button>
                              
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-9 w-9 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
                                onClick={() => confirmDeleteProject(project.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={projectToDelete !== null} onOpenChange={() => setProjectToDelete(null)}>
        <AlertDialogContent className="rounded-2xl border-border/50 shadow-2xl">
          <AlertDialogHeader>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <AlertDialogTitle className="text-lg">Delete Project</AlertDialogTitle>
                <AlertDialogDescription className="mt-1">
                  This action cannot be undone.
                </AlertDialogDescription>
              </div>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 sm:gap-0">
            <AlertDialogCancel className="rounded-xl border-border/60">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              className="rounded-xl bg-destructive hover:bg-destructive/90 shadow-md" 
              onClick={handleDeleteConfirmed}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Project
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
};

export default ProjectsManager;