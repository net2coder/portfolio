
import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProjectFormValues, Project } from '@/models/Project';
import ImageUpload from './ImageUpload';
import MultiImageUpload from './MultiImageUpload';
import { 
  Github, 
  ExternalLink, 
  FileImage, 
  Hash, 
  Sparkles, 
  Code, 
  Tag, 
  BookText, 
  ListChecks, 
  Puzzle,
  Users,
  Calendar,
  Building,
  Video,
  MessageSquare,
  Camera
} from 'lucide-react';

// Enhanced form schema with all fields
const projectSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  technologies: z.string().min(1, 'At least one technology is required'),
  tags: z.string().optional(),
  github: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  external: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  image: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  category: z.string().min(1, 'Category is required'),
  featured: z.boolean().default(false),
  longDescription: z.string().optional(),
  features: z.string().optional(),
  challenges: z.string().optional(),
  solutions: z.string().optional(),
  timeline: z.string().optional(),
  team: z.string().optional(),
  clientName: z.string().optional(),
  clientIndustry: z.string().optional(),
  testimonial: z.string().optional(),
  videoUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  galleryImages: z.string().optional(),
});

interface ProjectFormProps {
  initialValues?: Project;
  onSubmit: (data: ProjectFormValues) => void;
  isLoading: boolean;
}

const ProjectForm = ({ initialValues, onSubmit, isLoading }: ProjectFormProps) => {
  const categories = ['Frontend', 'Backend', 'Full Stack', 'Mobile', 'UI/UX', 'DevOps'];
  
  // Default form values
  const defaultValues: ProjectFormValues = {
    title: '',
    description: '',
    technologies: '',
    tags: '',
    github: '',
    external: '',
    image: '',
    category: 'Frontend',
    featured: false,
    longDescription: '',
    features: '',
    challenges: '',
    solutions: '',
    timeline: '',
    team: '',
    clientName: '',
    clientIndustry: '',
    testimonial: '',
    videoUrl: '',
    galleryImages: '',
  };
  
  // Initialize form
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: defaultValues,
  });
  
  // Update form values when initialValues changes
  useEffect(() => {
    if (initialValues) {
      form.reset({
        title: initialValues.title,
        description: initialValues.description,
        technologies: initialValues.technologies.join(', '),
        tags: initialValues.tags?.join(', ') || '',
        github: initialValues.github || '',
        external: initialValues.external || '',
        image: initialValues.image || '',
        category: initialValues.category,
        featured: initialValues.featured,
        longDescription: initialValues.longDescription || '',
        features: initialValues.features?.join('|') || '',
        challenges: initialValues.challenges?.join('|') || '',
        solutions: initialValues.solutions?.join('|') || '',
        timeline: initialValues.timeline || '',
        team: initialValues.team?.join('|') || '',
        clientName: initialValues.clientName || '',
        clientIndustry: initialValues.clientIndustry || '',
        testimonial: initialValues.testimonial || '',
        videoUrl: initialValues.videoUrl || '',
        galleryImages: initialValues.galleryImages?.join('|') || '',
      });
    }
  }, [initialValues, form]);

  // Format array strings for display
  const formatArrayText = (value: string | undefined) => {
    if (!value) return '';
    return value.split('|').join('\n');
  };
  
  // Parse display text to array string
  const parseArrayText = (value: string): string => {
    if (!value) return '';
    return value.split('\n').filter(line => line.trim()).join('|');
  };

  // Animation variants
  const formAnimation = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };

  // Handle textarea changes for array fields
  const handleArrayTextChange = (field: any, e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = parseArrayText(e.target.value);
    field.onChange(value);
  };

  // Handle gallery images
  const handleGalleryImagesChange = (field: any, urls: string[]) => {
    field.onChange(urls.join('|'));
  };
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <motion.div
          variants={formAnimation}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="basic">Basic Info</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="media">Media</TabsTrigger>
              <TabsTrigger value="client">Client Info</TabsTrigger>
            </TabsList>

            {/* Basic Information Tab */}
            <TabsContent value="basic" className="space-y-6">
              <Card className="overflow-hidden border-border/40 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Title Field */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-primary" />
                            Project Title
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="Enter project title" className="focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>
                  
                  {/* Description Field */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <BookText className="h-4 w-4 text-primary" />
                            Short Description
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Enter a brief project description"
                              className="min-h-24 resize-none focus-visible:ring-primary"
                              {...field} 
                            />
                          </FormControl>
                          <FormDescription>
                            A concise summary that appears in project cards and lists (100-200 characters recommended)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  {/* Category and Featured */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Hash className="h-4 w-4 text-primary" />
                              Category
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="focus-visible:ring-primary">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {categories.map(category => (
                                  <SelectItem key={category} value={category}>{category}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                    
                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="featured"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>Featured Project</FormLabel>
                              <FormDescription>
                                Featured projects are displayed prominently on the home page
                              </FormDescription>
                            </div>
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  </div>

                  {/* Technologies Field */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="technologies"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Code className="h-4 w-4 text-primary" />
                            Technologies
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="React, Node.js, MongoDB, etc. (comma separated)" className="focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormDescription>
                            Enter technologies separated by commas
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  {/* Tags Field */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="tags"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Tag className="h-4 w-4 text-primary" />
                            Tags (optional)
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="portfolio, web app, responsive, etc. (comma separated)" className="focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormDescription>
                            Enter tags separated by commas
                          </FormDescription>
                          <FormMessage />
                          {field.value && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {field.value.split(',').map((tag, index) => (
                                tag.trim() && (
                                  <Badge key={index} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                                    {tag.trim()}
                                  </Badge>
                                )
                              ))}
                            </div>
                          )}
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  {/* Links */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="github"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Github className="h-4 w-4 text-primary" />
                              GitHub Link (optional)
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="https://github.com/username/repo" className="focus-visible:ring-primary" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                    
                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="external"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <ExternalLink className="h-4 w-4 text-primary" />
                              External Link (optional)
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="https://your-project-demo.com" className="focus-visible:ring-primary" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Details Tab */}
            <TabsContent value="details" className="space-y-6">
              <Card className="overflow-hidden border-border/40 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookText className="h-5 w-5 text-primary" />
                    Project Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Long Description Field */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="longDescription"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <BookText className="h-4 w-4 text-primary" />
                            Detailed Description (optional)
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Enter a comprehensive description of the project"
                              className="min-h-32 resize-none focus-visible:ring-primary"
                              {...field} 
                            />
                          </FormControl>
                          <FormDescription>
                            A full description that appears on the project details page
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  {/* Features Field */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="features"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <ListChecks className="h-4 w-4 text-primary" />
                            Features (optional)
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Enter project features (one per line)"
                              className="min-h-24 resize-none focus-visible:ring-primary"
                              value={formatArrayText(field.value)}
                              onChange={(e) => handleArrayTextChange(field, e)}
                            />
                          </FormControl>
                          <FormDescription>
                            List key features of your project (one per line)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  {/* Challenges & Solutions Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="challenges"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Puzzle className="h-4 w-4 text-primary" />
                              Challenges (optional)
                            </FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Enter challenges faced (one per line)"
                                className="min-h-24 resize-none focus-visible:ring-primary"
                                value={formatArrayText(field.value)}
                                onChange={(e) => handleArrayTextChange(field, e)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="solutions"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Puzzle className="h-4 w-4 text-primary" />
                              Solutions (optional)
                            </FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Enter solutions implemented (one per line)"
                                className="min-h-24 resize-none focus-visible:ring-primary"
                                value={formatArrayText(field.value)}
                                onChange={(e) => handleArrayTextChange(field, e)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  </div>

                  {/* Timeline and Team */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="timeline"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-primary" />
                              Timeline (optional)
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., 3 months, Jan 2024 - Mar 2024" className="focus-visible:ring-primary" {...field} />
                            </FormControl>
                            <FormDescription>
                              Project duration or completion timeframe
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="team"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-primary" />
                              Team Members (optional)
                            </FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Enter team member names (one per line)"
                                className="min-h-20 resize-none focus-visible:ring-primary"
                                value={formatArrayText(field.value)}
                                onChange={(e) => handleArrayTextChange(field, e)}
                              />
                            </FormControl>
                            <FormDescription>
                              List team members who worked on this project
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Media Tab */}
            <TabsContent value="media" className="space-y-6">
              <Card className="overflow-hidden border-border/40 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5 text-primary" />
                    Media & Images
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Main Image Upload */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="image"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <FileImage className="h-4 w-4 text-primary" />
                            Main Project Image
                          </FormLabel>
                          <FormControl>
                            <ImageUpload
                              value={field.value}
                              onChange={field.onChange}
                              placeholder="Upload main project image"
                            />
                          </FormControl>
                          <FormDescription>
                            This image will be used as the main project thumbnail
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  {/* Gallery Images */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="galleryImages"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Camera className="h-4 w-4 text-primary" />
                            Gallery Images (optional)
                          </FormLabel>
                          <FormControl>
                            <MultiImageUpload
                              value={field.value ? field.value.split('|').filter(url => url.trim()) : []}
                              onChange={(urls) => handleGalleryImagesChange(field, urls)}
                              maxImages={10}
                            />
                          </FormControl>
                          <FormDescription>
                            Upload additional images for the project gallery (up to 10 images)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  {/* Video URL */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="videoUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Video className="h-4 w-4 text-primary" />
                            Video URL (optional)
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="https://youtube.com/watch?v=..." className="focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormDescription>
                            Add a demo video or presentation link (YouTube, Vimeo, etc.)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Client Information Tab */}
            <TabsContent value="client" className="space-y-6">
              <Card className="overflow-hidden border-border/40 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5 text-primary" />
                    Client Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Client Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="clientName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Building className="h-4 w-4 text-primary" />
                              Client Name (optional)
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Enter client or company name" className="focus-visible:ring-primary" {...field} />
                            </FormControl>
                            <FormDescription>
                              Name of the client or organization this project was built for
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <motion.div variants={itemAnimation}>
                      <FormField
                        control={form.control}
                        name="clientIndustry"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Building className="h-4 w-4 text-primary" />
                              Client Industry (optional)
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Healthcare, Finance, E-commerce" className="focus-visible:ring-primary" {...field} />
                            </FormControl>
                            <FormDescription>
                              The industry or sector the client operates in
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  </div>

                  {/* Testimonial */}
                  <motion.div variants={itemAnimation}>
                    <FormField
                      control={form.control}
                      name="testimonial"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <MessageSquare className="h-4 w-4 text-primary" />
                            Client Testimonial (optional)
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Enter client feedback or testimonial"
                              className="min-h-24 resize-none focus-visible:ring-primary"
                              {...field} 
                            />
                          </FormControl>
                          <FormDescription>
                            Positive feedback or testimonial from the client about this project
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          
          <div className="flex justify-end gap-3">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="relative overflow-hidden group min-w-32"
            >
              <span className="relative z-10">
                {isLoading ? 'Saving...' : initialValues ? 'Update Project' : 'Create Project'}
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-full bg-white/20 transition-all duration-200 group-hover:w-full"></span>
            </Button>
          </div>
        </motion.div>
      </form>
    </Form>
  );
};

export default ProjectForm;
