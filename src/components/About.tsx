
import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const skills = [
  "JavaScript (ES6+)", "TypeScript", "React", "Node.js", 
  "Express", "MongoDB", "GraphQL", "Next.js", 
  "TailwindCSS", "Firebase", "AWS", "Docker"
];

const About = () => {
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
        <span className="number">01.</span> About Me
      </h2>

      <div 
        className={cn(
          "grid grid-cols-1 md:grid-cols-3 gap-10 opacity-0 transform translate-y-8 transition-all duration-500",
          isVisible && "opacity-100 translate-y-0"
        )}
      >
        <div className="md:col-span-2 text-lg">
          <p className="mb-4">
            Hello! I'm Alok, a passionate software developer with expertise in creating digital experiences 
            that are both functional and beautiful.
          </p>
          
          <p className="mb-4">
            My journey in web development started in 2015 when I discovered my passion for
            building things that live on the internet. Since then, I've been continuously
            learning and expanding my skill set to stay at the forefront of modern web development.
          </p>
          
          <p className="mb-4">
            I've had the privilege of working with various teams and clients, from startups to large
            corporations, helping them achieve their digital goals through clean, efficient code and
            user-centric design.
          </p>
          
          <p className="mb-8">
            Here are a few technologies I've been working with recently:
          </p>
          
          <ul className="grid grid-cols-2 gap-2">
            {skills.map((skill, index) => (
              <li key={index} className="flex items-start mb-2">
                <span className="text-portfolio-primary mr-2">▹</span>
                <span className="font-mono text-sm">{skill}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex justify-center md:justify-start">
          <div className="relative group w-64 h-64">
            <div className="absolute inset-0 border-2 border-portfolio-primary rounded translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-all duration-300"></div>
            <div className="absolute inset-0 bg-portfolio-primary/20 rounded z-10 group-hover:bg-transparent transition-all duration-300"></div>
            <img 
              src="https://avatars.githubusercontent.com/u/166150166?v=4" 
              alt="Alok Kumar"
              className="rounded w-full h-full object-cover relative z-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
