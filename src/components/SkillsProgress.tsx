import React, { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { getSkills, Skill } from '@/services/contentService';

const defaultSkills: Skill[] = [
  { id: '1', name: 'React', level: 95, category: 'frontend', sort_order: 0 },
  { id: '2', name: 'JavaScript', level: 90, category: 'frontend', sort_order: 1 },
  { id: '3', name: 'TypeScript', level: 85, category: 'frontend', sort_order: 2 },
  { id: '4', name: 'HTML & CSS', level: 90, category: 'frontend', sort_order: 3 },
  { id: '5', name: 'Next.js', level: 80, category: 'frontend', sort_order: 4 },
  { id: '6', name: 'Tailwind CSS', level: 85, category: 'frontend', sort_order: 5 },
  { id: '7', name: 'Node.js', level: 85, category: 'backend', sort_order: 0 },
  { id: '8', name: 'Express', level: 80, category: 'backend', sort_order: 1 },
  { id: '9', name: 'MongoDB', level: 75, category: 'backend', sort_order: 2 },
  { id: '10', name: 'PostgreSQL', level: 70, category: 'backend', sort_order: 3 },
  { id: '11', name: 'GraphQL', level: 65, category: 'backend', sort_order: 4 },
  { id: '12', name: 'Firebase', level: 75, category: 'backend', sort_order: 5 },
  { id: '13', name: 'Git', level: 85, category: 'tools', sort_order: 0 },
  { id: '14', name: 'Docker', level: 70, category: 'tools', sort_order: 1 },
  { id: '15', name: 'Testing (Jest/RTL)', level: 75, category: 'tools', sort_order: 2 },
  { id: '16', name: 'CI/CD', level: 65, category: 'tools', sort_order: 3 },
  { id: '17', name: 'AWS', level: 60, category: 'tools', sort_order: 4 },
  { id: '18', name: 'Figma', level: 70, category: 'tools', sort_order: 5 },
];

const SkillsProgress: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend' | 'tools'>('frontend');
  const [isVisible, setIsVisible] = useState(false);
  const [skills, setSkills] = useState<Skill[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const loadSkills = async () => {
      const data = await getSkills();
      if (data && data.length > 0) {
        setSkills(data);
      } else {
        setSkills(defaultSkills);
      }
    };
    loadSkills();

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
          <div key={skill.id} className="mb-4">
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