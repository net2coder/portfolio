import React from 'react';
import Layout from '@/components/Layout';
import ExperienceSection from '@/components/Experience';
import SEO from '@/components/SEO';

const Experience = () => {
  return (
    <>
      <SEO
        title="Work Experience | Alok Kumar - Full Stack Developer | net2coder"
        description="View Alok Kumar's professional work experience as a full stack developer and software engineer. Experience with React, TypeScript, Node.js, and modern web technologies."
        keywords="work experience, software engineer experience, developer experience, full stack developer resume, professional experience"
        url="https://www.net2coder.in/experience"
      />
      <Layout>
        <ExperienceSection />
      </Layout>
    </>
  );
};

export default Experience;
