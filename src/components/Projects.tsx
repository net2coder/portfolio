
import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Folder } from 'lucide-react';
import { cn } from '@/lib/utils';

const featuredProjects = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform built with React, Node.js, and MongoDB. Includes features like product search, filtering, cart management, user authentication, and payment processing.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    github: "https://github.com/net2coder/ecommerce-platform",
    external: "https://ecommerce-demo.net2coder.dev",
    image: "https://images.unsplash.com/photo-1633174524827-db00a6b7bc74?auto=format&fit=crop&w=800&q=60"
  },
  {
    title: "Project Management Dashboard",
    description: "A comprehensive project management tool that helps teams track tasks, deadlines, and resources. Features include Kanban boards, Gantt charts, time tracking, and team collaboration tools.",
    technologies: ["Next.js", "TypeScript", "GraphQL", "PostgreSQL", "Docker"],
    github: "https://github.com/net2coder/project-dashboard",
    external: "https://pm-dashboard.net2coder.dev",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=60"
  }
];

const otherProjects = [
  {
    title: "Weather App",
    description: "A React-based weather application that provides current weather and forecasts for any location using the OpenWeatherMap API.",
    technologies: ["React", "Tailwind CSS", "API Integration"],
    github: "https://github.com/net2coder/weather-app",
    external: "https://weather.net2coder.dev"
  },
  {
    title: "Blog Platform",
    description: "A blogging platform with features like rich text editing, comments, likes, and user profiles. Built with modern web technologies.",
    technologies: ["Next.js", "Firebase", "Tailwind CSS"],
    github: "https://github.com/net2coder/blog-platform",
    external: "https://blog.net2coder.dev"
  },
  {
    title: "Task Manager",
    description: "A simple yet powerful task management application with features like task categorization, due dates, and priority levels.",
    technologies: ["Vue.js", "Vuex", "Node.js", "MongoDB"],
    github: "https://github.com/net2coder/task-manager",
    external: "https://tasks.net2coder.dev"
  },
  {
    title: "Crypto Tracker",
    description: "A cryptocurrency tracking application that displays real-time prices, market capitalization, and historical data for various cryptocurrencies.",
    technologies: ["React", "Redux", "CoinGecko API", "Chart.js"],
    github: "https://github.com/net2coder/crypto-tracker",
    external: "https://crypto.net2coder.dev"
  },
  {
    title: "Portfolio Generator",
    description: "A web application that helps developers create beautiful portfolios with minimal effort. Includes customizable templates and themes.",
    technologies: ["React", "Styled Components", "Firebase"],
    github: "https://github.com/net2coder/portfolio-generator",
    external: "https://create-portfolio.net2coder.dev"
  },
  {
    title: "Recipe Finder",
    description: "A recipe search application that allows users to find recipes based on ingredients they have, dietary restrictions, and cuisine preferences.",
    technologies: ["JavaScript", "React", "Spoonacular API"],
    github: "https://github.com/net2coder/recipe-finder",
    external: "https://recipes.net2coder.dev"
  }
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  return (
    <section ref={sectionRef} className="min-h-screen py-20 px-6 md:px-16 lg:px-24 pt-32">
      <h2 className="section-heading">
        <span className="number">03.</span> Some Things I've Built
      </h2>

      <div className="space-y-24">
        {/* Featured Projects */}
        <div 
          className={cn(
            "space-y-24 opacity-0 transform translate-y-8 transition-all duration-500",
            isVisible && "opacity-100 translate-y-0"
          )}
        >
          {featuredProjects.map((project, index) => (
            <div 
              key={index} 
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
            >
              {/* Project Image */}
              <div className="w-full md:w-7/12 h-64 md:h-80 relative group">
                <a href={project.external} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                  <div className="absolute inset-0 bg-portfolio-primary/20 group-hover:bg-transparent transition-all duration-300 z-10 rounded"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover rounded"
                  />
                </a>
              </div>
              
              {/* Project Info */}
              <div 
                className={`w-full md:w-5/12 z-10 text-right ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}
              >
                <p className="font-mono text-portfolio-primary text-sm mb-1">Featured Project</p>
                <h3 className="text-2xl font-bold text-portfolio-white mb-4">{project.title}</h3>
                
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
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover-effect"
                    aria-label={`GitHub repository for ${project.title}`}
                  >
                    <Github size={20} />
                  </a>
                  <a 
                    href={project.external} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover-effect"
                    aria-label={`Live demo for ${project.title}`}
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="pt-16">
          <h3 className="text-2xl font-bold text-portfolio-white text-center mb-8">Other Noteworthy Projects</h3>
          
          <div 
            className={cn(
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 opacity-0 transform translate-y-8 transition-all duration-500",
              isVisible && "opacity-100 translate-y-0"
            )}
            style={{ transitionDelay: '200ms' }}
          >
            {otherProjects.map((project, index) => (
              <div 
                key={index} 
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
                
                <h3 className="text-xl font-semibold text-portfolio-white mb-2">{project.title}</h3>
                <p className="text-portfolio-slate mb-4 flex-grow">{project.description}</p>
                
                <ul className="flex flex-wrap gap-2 text-xs text-portfolio-slate mt-auto">
                  {project.technologies.map((tech, techIndex) => (
                    <li key={techIndex} className="font-mono">{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
