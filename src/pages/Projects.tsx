import React from 'react';
import Layout from '@/components/Layout';
import ProjectsSection from '@/components/Projects';
import SEO from '@/components/SEO';

const Projects = () => {
  return (
    <>
      <SEO
        title="Projects | Portfolio - Alok Kumar | net2coder"
        description="Explore my portfolio of web development projects. Full stack applications built with React, TypeScript, Node.js, and modern technologies. View live demos and source code."
        keywords="web development projects, React projects, full stack projects, portfolio projects, software projects, TypeScript projects, Node.js projects"
        url="https://www.net2coder.in/projects"
      />
      <Layout>
        <ProjectsSection />
      </Layout>
    </>
  );
};

export default Projects;
