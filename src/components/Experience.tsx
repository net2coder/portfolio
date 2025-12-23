import React, { useEffect, useRef, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from '@/lib/utils';
import { getExperiences, Experience as ExperienceType } from '@/services/contentService';

const defaultExperiences: ExperienceType[] = [
  {
    id: "company1",
    company: "Google",
    title: "Senior Software Engineer",
    date_range: "January 2021 - Present",
    location: "Remote",
    technologies: ["React", "TypeScript", "Go"],
    responsibilities: [
      "Led the development of multiple features for Google Cloud Platform using React, TypeScript, and Go",
      "Optimized front-end performance resulting in 30% faster load times",
      "Mentored junior developers and conducted code reviews to maintain high code quality",
      "Collaborated with product and design teams to implement new features and improvements"
    ],
    sort_order: 0
  },
  {
    id: "company2",
    company: "Microsoft",
    title: "Full Stack Developer",
    date_range: "June 2018 - December 2020",
    location: "Seattle, USA",
    technologies: ["React", "Node.js", "SQL Server"],
    responsibilities: [
      "Developed and maintained web applications using React, Node.js, and SQL Server",
      "Implemented CI/CD pipelines using Azure DevOps to streamline deployment processes",
      "Built RESTful APIs consumed by front-end applications and mobile clients",
      "Participated in agile development processes, including daily stand-ups and sprint planning"
    ],
    sort_order: 1
  }
];

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [experiences, setExperiences] = useState<ExperienceType[] | null>(null);
  const [activeTab, setActiveTab] = useState<string>('');

  useEffect(() => {
    let isMounted = true;
    
    const loadExperiences = async () => {
      try {
        const data = await getExperiences();
        if (!isMounted) return;
        
        if (data && data.length > 0) {
          setExperiences(data);
          setActiveTab(data[0].id);
        } else {
          setExperiences(defaultExperiences);
          setActiveTab(defaultExperiences[0].id);
        }
      } catch (error) {
        console.error('Error loading experiences:', error);
        if (isMounted) {
          setExperiences(defaultExperiences);
          setActiveTab(defaultExperiences[0].id);
        }
      }
    };
    
    loadExperiences();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!experiences) return;

    // Never hide content; we only use the observer to trigger the entrance animation
    setIsVisible(true);

    const raf = requestAnimationFrame(() => {
      if (!sectionRef.current) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );

      observer.observe(sectionRef.current);

      return () => observer.disconnect();
    });

    return () => cancelAnimationFrame(raf);
  }, [experiences]);

  if (!experiences || !activeTab) {
    return (
      <section className="min-h-screen py-20 px-6 md:px-16 lg:px-24 pt-32">
        <h2 className="section-heading">
          <span className="number">02.</span> Where I've Worked
        </h2>
        <div className="max-w-3xl mx-auto flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="min-h-screen py-20 px-6 md:px-16 lg:px-24 pt-32">
      <h2 className="section-heading">
        <span className="number">02.</span> Where I've Worked
      </h2>

      <div 
        className={cn(
          "max-w-3xl mx-auto opacity-0 transform translate-y-8 transition-all duration-500",
          isVisible && "opacity-100 translate-y-0"
        )}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="flex flex-wrap sm:flex-nowrap mb-6 bg-transparent h-auto">
            {experiences.map((exp) => (
              <TabsTrigger 
                key={exp.id} 
                value={exp.id}
                className="px-4 py-2 text-sm font-mono text-portfolio-slate data-[state=active]:text-portfolio-primary data-[state=active]:border-l-2 data-[state=active]:border-portfolio-primary data-[state=active]:bg-portfolio-backgroundLight rounded-none focus:outline-none transition-all"
              >
                {exp.company}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {experiences.map((exp) => (
            <TabsContent key={exp.id} value={exp.id} className="mt-0">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-portfolio-white">
                  {exp.title} <span className="text-portfolio-primary">@ {exp.company}</span>
                </h3>
                
                <p className="font-mono text-sm">{exp.date_range}</p>
                
                <ul className="space-y-3 mt-6">
                  {exp.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-portfolio-primary mr-2 mt-1">▹</span>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Experience;