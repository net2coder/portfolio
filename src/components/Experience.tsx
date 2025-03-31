
import React, { useEffect, useRef, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from '@/lib/utils';

const experiences = [
  {
    id: "company1",
    company: "Google",
    title: "Senior Software Engineer",
    date: "January 2021 - Present",
    responsibilities: [
      "Led the development of multiple features for Google Cloud Platform using React, TypeScript, and Go",
      "Optimized front-end performance resulting in 30% faster load times",
      "Mentored junior developers and conducted code reviews to maintain high code quality",
      "Collaborated with product and design teams to implement new features and improvements"
    ]
  },
  {
    id: "company2",
    company: "Microsoft",
    title: "Full Stack Developer",
    date: "June 2018 - December 2020",
    responsibilities: [
      "Developed and maintained web applications using React, Node.js, and SQL Server",
      "Implemented CI/CD pipelines using Azure DevOps to streamline deployment processes",
      "Built RESTful APIs consumed by front-end applications and mobile clients",
      "Participated in agile development processes, including daily stand-ups and sprint planning"
    ]
  },
  {
    id: "company3",
    company: "Facebook",
    title: "Front-End Engineer",
    date: "August 2016 - May 2018",
    responsibilities: [
      "Designed and implemented user interfaces using React and Redux",
      "Collaborated with UX designers to create responsive and accessible web applications",
      "Wrote unit and integration tests using Jest and React Testing Library",
      "Participated in code reviews and provided constructive feedback to team members"
    ]
  },
  {
    id: "company4",
    company: "Startup Inc.",
    title: "Junior Developer",
    date: "January 2015 - July 2016",
    responsibilities: [
      "Developed responsive websites using HTML, CSS, and JavaScript",
      "Assisted in the development of a custom CMS using PHP and MySQL",
      "Collaborated with the design team to implement UI/UX improvements",
      "Participated in client meetings to gather requirements and provide technical insights"
    ]
  }
];

const Experience = () => {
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
      { threshold: 0.2 }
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
        <span className="number">02.</span> Where I've Worked
      </h2>

      <div 
        className={cn(
          "max-w-3xl mx-auto opacity-0 transform translate-y-8 transition-all duration-500",
          isVisible && "opacity-100 translate-y-0"
        )}
      >
        <Tabs defaultValue="company1" className="w-full">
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
                
                <p className="font-mono text-sm">{exp.date}</p>
                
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
