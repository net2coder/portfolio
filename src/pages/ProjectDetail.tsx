
import React from 'react';
import Layout from '@/components/Layout';
import ProjectDetails from '@/components/ProjectDetails';
import { useLanguage } from '@/contexts/LanguageContext';

const ProjectDetail = () => {
  const { translate } = useLanguage();
  
  return (
    <Layout>
      <ProjectDetails />
    </Layout>
  );
};

export default ProjectDetail;
