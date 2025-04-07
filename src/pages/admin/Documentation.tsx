
import { motion } from 'framer-motion';
import { BookOpen, FileText, BookMarked, BookIcon, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const Documentation = () => {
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

  const documentationSections = [
    {
      title: "Getting Started",
      description: "Learn how to navigate the admin panel and manage your portfolio",
      icon: BookOpen,
      items: [
        "Dashboard Overview", 
        "Navigation Guide", 
        "User Permissions"
      ]
    },
    {
      title: "Project Management",
      description: "Create, edit, and manage portfolio projects",
      icon: FileText,
      items: [
        "Creating Projects", 
        "Editing Project Details", 
        "Managing Featured Projects",
        "Adding Project Tags"
      ]
    },
    {
      title: "Best Practices",
      description: "Tips and recommendations for effective portfolio management",
      icon: BookMarked,
      items: [
        "Image Optimization", 
        "Writing Effective Descriptions", 
        "Choosing the Right Tags",
        "Project Categorization"
      ]
    }
  ];
  
  return (
    <motion.div 
      className="space-y-8 max-w-4xl mx-auto"
      variants={containerAnimation}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemAnimation}>
        <div className="flex items-center gap-2">
          <BookIcon size={28} className="text-primary" />
          <h1 className="text-3xl font-bold tracking-tight">Documentation</h1>
        </div>
        <p className="text-muted-foreground mt-2">
          Welcome to the Portfolio Admin Documentation. Here you'll find guides and information on how to manage your portfolio effectively.
        </p>
      </motion.div>

      <motion.div variants={itemAnimation} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {documentationSections.map((section, index) => (
          <Card key={index} className="overflow-hidden border-border/40 hover:border-primary/30 transition-colors duration-300 group">
            <CardHeader className="bg-muted/30 border-b border-border/20 pb-4">
              <div className="flex items-center gap-2">
                <section.icon className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">{section.title}</CardTitle>
              </div>
              <CardDescription className="text-sm mt-2">
                {section.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-3">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm hover:text-primary transition-colors cursor-pointer group">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/70"></div>
                    <span>{item}</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <motion.div variants={itemAnimation} className="mt-12 space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Quick Reference
        </h2>
        <Separator className="my-4" />
        <div className="prose prose-sm max-w-none">
          <p>
            This admin panel allows you to manage all aspects of your portfolio website. 
            You can add new projects, edit existing ones, and control which projects are featured on your homepage.
          </p>
          <h3>Key Features:</h3>
          <ul>
            <li><strong>Project Management:</strong> Create, edit, and delete portfolio projects</li>
            <li><strong>Media Management:</strong> Upload and manage project images</li>
            <li><strong>Content Organization:</strong> Add tags and categories to keep your portfolio organized</li>
            <li><strong>Featured Projects:</strong> Select which projects should be featured on your homepage</li>
          </ul>
          <p>
            For more detailed documentation, please refer to the specific sections above or contact the system administrator.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Documentation;
