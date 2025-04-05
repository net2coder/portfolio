
import React, { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools';
}

const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'JavaScript', level: 90, category: 'frontend' },
  { name: 'TypeScript', level: 85, category: 'frontend' },
  { name: 'HTML & CSS', level: 90, category: 'frontend' },
  { name: 'Next.js', level: 80, category: 'frontend' },
  { name: 'Tailwind CSS', level: 85, category: 'frontend' },
  
  // Backend
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'Express', level: 80, category: 'backend' },
  { name: 'MongoDB', level: 75, category: 'backend' },
  { name: 'PostgreSQL', level: 70, category: 'backend' },
  { name: 'GraphQL', level: 65, category: 'backend' },
  { name: 'Firebase', level: 75, category: 'backend' },
  
  // Tools & Others
  { name: 'Git', level: 85, category: 'tools' },
  { name: 'Docker', level: 70, category: 'tools' },
  { name: 'Testing (Jest/RTL)', level: 75, category: 'tools' },
  { name: 'CI/CD', level: 65, category: 'tools' },
  { name: 'AWS', level: 60, category: 'tools' },
  { name: 'Figma', level: 70, category: 'tools' },
];

const SkillsProgress: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend' | 'tools'>('frontend');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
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
    
    return () => observer.disconnect();
  }, []);
  
  const filteredSkills = skills.filter(skill => skill.category === activeTab);
  
  return (
    <div ref={sectionRef} className="py-12">
      <h2 className="text-2xl font-bold text-portfolio-white mb-8">Technical Skills</h2>
      
      <div className="flex border-b border-portfolio-backgroundLight mb-8">
        <button
          onClick={() => setActiveTab('frontend')}
          className={cn(
            "px-4 py-2 font-medium text-sm",
            activeTab === 'frontend'
              ? "text-portfolio-primary border-b-2 border-portfolio-primary"
              : "text-portfolio-slate hover:text-portfolio-white"
          )}
        >
          Frontend
        </button>
        <button
          onClick={() => setActiveTab('backend')}
          className={cn(
            "px-4 py-2 font-medium text-sm",
            activeTab === 'backend'
              ? "text-portfolio-primary border-b-2 border-portfolio-primary"
              : "text-portfolio-slate hover:text-portfolio-white"
          )}
        >
          Backend
        </button>
        <button
          onClick={() => setActiveTab('tools')}
          className={cn(
            "px-4 py-2 font-medium text-sm",
            activeTab === 'tools'
              ? "text-portfolio-primary border-b-2 border-portfolio-primary"
              : "text-portfolio-slate hover:text-portfolio-white"
          )}
        >
          Tools & Others
        </button>
      </div>
      
      <div className="space-y-6">
        {filteredSkills.map((skill, index) => (
          <div key={skill.name} className="mb-4">
            <div className="flex justify-between mb-1">
              <span className="text-portfolio-white">{skill.name}</span>
              <span className="text-portfolio-primary font-mono">{skill.level}%</span>
            </div>
            <div className="h-2 bg-portfolio-backgroundLight rounded-full overflow-hidden">
              <div 
                className={cn(
                  "h-full bg-portfolio-primary transition-all duration-1000 ease-out",
                  isVisible ? "w-0" : ""
                )}
                style={{ 
                  width: isVisible ? `${skill.level}%` : '0%',
                  transitionDelay: `${index * 100}ms`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsProgress;
