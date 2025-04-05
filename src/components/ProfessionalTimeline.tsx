
import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface TimelineItem {
  id: number;
  year: string;
  role: string;
  company: string;
  location: string;
  description: string[];
  technologies: string[];
}

const timelineData: TimelineItem[] = [
  {
    id: 1,
    year: "2023 - Present",
    role: "Senior Frontend Developer",
    company: "TechGrowth Inc.",
    location: "Remote",
    description: [
      "Lead the frontend development of the company's main SaaS platform",
      "Mentored junior developers and conducted code reviews",
      "Implemented new features and optimized performance",
      "Collaborated with UX designers to improve user experience"
    ],
    technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Redux"]
  },
  {
    id: 2,
    year: "2021 - 2023",
    role: "Frontend Developer",
    company: "Digital Solutions Ltd.",
    location: "New Delhi, India",
    description: [
      "Developed responsive web applications using modern JavaScript frameworks",
      "Worked on multiple client projects across various industries",
      "Integrated RESTful APIs and implemented state management solutions",
      "Participated in agile development processes with cross-functional teams"
    ],
    technologies: ["React", "JavaScript", "CSS3", "HTML5", "REST APIs"]
  },
  {
    id: 3,
    year: "2019 - 2021",
    role: "Web Developer",
    company: "CreativeWeb Agency",
    location: "Bangalore, India",
    description: [
      "Built websites for small to medium-sized businesses",
      "Implemented responsive designs and ensured cross-browser compatibility",
      "Collaborated with designers to translate mockups into functional websites",
      "Maintained existing client websites and implemented updates"
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "jQuery", "WordPress"]
  },
  {
    id: 4,
    year: "2018 - 2019",
    role: "Junior Developer",
    company: "StartUp Innovations",
    location: "Pune, India",
    description: [
      "Assisted in developing and maintaining web applications",
      "Debugged issues and fixed bugs in existing codebases",
      "Participated in daily stand-ups and sprint planning meetings",
      "Learned and applied best practices in web development"
    ],
    technologies: ["JavaScript", "HTML", "CSS", "Bootstrap", "PHP"]
  }
];

const ProfessionalTimeline: React.FC = () => {
  const [activeItem, setActiveItem] = useState<number>(1);
  const [isVisible, setIsVisible] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (timelineRef.current) {
      observer.observe(timelineRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const currentItem = timelineData.find(item => item.id === activeItem) || timelineData[0];

  return (
    <div ref={timelineRef} className="py-12">
      <h2 className="text-2xl font-bold text-portfolio-white mb-8">Professional Experience</h2>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Timeline Navigation */}
        <div className="md:w-1/3">
          <div className="border-l-2 border-portfolio-backgroundLight pl-4 space-y-8 relative">
            {timelineData.map((item) => (
              <div 
                key={item.id} 
                className={cn(
                  "cursor-pointer transition-all duration-300 transform",
                  activeItem === item.id ? "scale-105" : "hover:translate-x-1"
                )}
                onClick={() => setActiveItem(item.id)}
              >
                <div 
                  className={cn(
                    "absolute -left-1.5 w-3 h-3 rounded-full transition-all duration-300", 
                    activeItem === item.id ? "bg-portfolio-primary scale-125" : "bg-portfolio-backgroundLight"
                  )}
                  style={{ top: `calc(${timelineData.findIndex(t => t.id === item.id) * 8}rem + 0.5rem)` }}
                />
                <div 
                  className={cn(
                    "p-4 rounded transition-all duration-300",
                    activeItem === item.id 
                      ? "bg-portfolio-backgroundLight border-l-2 border-portfolio-primary" 
                      : "hover:bg-portfolio-backgroundLight/30"
                  )}
                >
                  <p className="font-mono text-sm text-portfolio-primary">{item.year}</p>
                  <h3 
                    className={cn(
                      "font-medium transition-colors duration-300",
                      activeItem === item.id ? "text-portfolio-white" : "text-portfolio-slate"
                    )}
                  >
                    {item.role}
                  </h3>
                  <p className="text-sm text-portfolio-slate">{item.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Timeline Content */}
        <div 
          className={cn(
            "md:w-2/3 bg-portfolio-backgroundLight rounded-lg p-6 opacity-0 transform translate-y-4 transition-all duration-500",
            isVisible && "opacity-100 translate-y-0"
          )}
        >
          <div className="mb-4">
            <h3 className="text-xl font-bold text-portfolio-white">{currentItem.role}</h3>
            <div className="flex items-center justify-between">
              <p className="text-portfolio-primary font-medium">{currentItem.company}</p>
              <p className="text-sm text-portfolio-slate">{currentItem.location}</p>
            </div>
            <p className="text-sm font-mono text-portfolio-slate mt-1">{currentItem.year}</p>
          </div>
          
          <ul className="list-disc pl-5 space-y-2 mb-6 text-portfolio-slate">
            {currentItem.description.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
          
          <div>
            <p className="text-sm font-mono text-portfolio-primary mb-2">Technologies Used:</p>
            <div className="flex flex-wrap gap-2">
              {currentItem.technologies.map((tech, index) => (
                <span 
                  key={index} 
                  className="bg-portfolio-background px-3 py-1 rounded-full text-xs font-mono text-portfolio-slate"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTimeline;
