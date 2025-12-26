import React from 'react';
import Layout from '@/components/Layout';
import AboutSection from '@/components/About';
import SkillsProgress from '@/components/SkillsProgress';
import DownloadableResume from '@/components/DownloadableResume';
import ProfessionalTimeline from '@/components/ProfessionalTimeline';
import SEO from '@/components/SEO';

const About = () => {
  return (
    <>
      <SEO
        title="About Me | Alok Kumar - Full Stack Developer | net2coder"
        description="Learn about Alok Kumar, a full stack developer and software engineer. Discover my skills, experience, and journey in web development. View my technical expertise in React, TypeScript, Node.js, and more."
        keywords="about Alok Kumar, full stack developer bio, software engineer experience, React developer skills, web developer portfolio, technical skills"
        url="https://www.net2coder.in/about"
      />
      <Layout>
        <AboutSection />
        <div className="container mx-auto px-6 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <ProfessionalTimeline />
            </div>
            <div className="md:col-span-1">
              <SkillsProgress />
              <DownloadableResume />
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default About;
