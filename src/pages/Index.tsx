import React from 'react';
import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import ProjectsOverview from '@/components/ProjectsOverview';
import SEO from '@/components/SEO';

const Index = () => {
  return (
    <>
      <SEO
        title="Alok Kumar | Full Stack Developer & Software Engineer | net2coder"
        description="Portfolio of Alok Kumar, a full stack developer and software engineer specializing in React, TypeScript, Node.js, and modern web technologies. View projects, experience, and get in touch."
        keywords="Alok Kumar, net2coder, full stack developer, software engineer, React developer, TypeScript, Node.js, web developer, portfolio, frontend developer, backend developer"
      />
      <Layout>
        <Hero />
        <ProjectsOverview />
      </Layout>
    </>
  );
};

export default Index;
