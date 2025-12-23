
import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { getExperiences, Experience } from '@/services/contentService';
import { Loader2 } from 'lucide-react';

interface TimelineItem {
  id: string;
  year: string;
  role: string;
  company: string;
  location: string;
  description: string[];
  technologies: string[];
}

const defaultTimelineData: TimelineItem[] = [
  {
    id: '1',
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
  }
];

const ProfessionalTimeline: React.FC = () => {
  const [timelineData, setTimelineData] = useState<TimelineItem[]>([]);
  const [activeItem, setActiveItem] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadExperiences = async () => {
      setLoading(true);
      const data = await getExperiences();
      
      if (data && data.length > 0) {
        const mapped: TimelineItem[] = data.map((exp: Experience) => ({
          id: exp.id,
          year: exp.date_range,
          role: exp.title,
          company: exp.company,
          location: exp.location || '',
          description: exp.responsibilities,
          technologies: exp.technologies || []
        }));
        setTimelineData(mapped);
        setActiveItem(mapped[0].id);
      } else {
        setTimelineData(defaultTimelineData);
        setActiveItem(defaultTimelineData[0].id);
      }
      setLoading(false);
    };

    loadExperiences();
  }, []);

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

  if (loading) {
    return (
      <div className="py-12">
        <h2 className="text-2xl font-bold text-portfolio-white mb-8">Professional Experience</h2>
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-portfolio-primary" />
        </div>
      </div>
    );
  }

  if (timelineData.length === 0) {
    return (
      <div className="py-12">
        <h2 className="text-2xl font-bold text-portfolio-white mb-8">Professional Experience</h2>
        <p className="text-portfolio-slate text-center">No experience data available.</p>
      </div>
    );
  }

  return (
    <div ref={timelineRef} className="py-12">
      <h2 className="text-2xl font-bold text-portfolio-white mb-8">Professional Experience</h2>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Timeline Navigation */}
        <div className="md:w-1/3">
          <div className="border-l-2 border-portfolio-backgroundLight pl-4 space-y-8 relative">
            {timelineData.map((item, index) => (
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
                  style={{ top: `calc(${index * 8}rem + 0.5rem)` }}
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
        {currentItem && (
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
                {currentItem.location && <p className="text-sm text-portfolio-slate">{currentItem.location}</p>}
              </div>
              <p className="text-sm font-mono text-portfolio-slate mt-1">{currentItem.year}</p>
            </div>
            
            <ul className="list-disc pl-5 space-y-2 mb-6 text-portfolio-slate">
              {currentItem.description.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
            
            {currentItem.technologies.length > 0 && (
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
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessionalTimeline;
