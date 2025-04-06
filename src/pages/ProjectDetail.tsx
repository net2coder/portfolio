
import React, { useEffect } from 'react';
import Layout from '@/components/Layout';
import ProjectDetails from '@/components/ProjectDetails';
import { useLanguage } from '@/contexts/LanguageContext';
import { useParams } from 'react-router-dom';

const ProjectDetail = () => {
  const { translate } = useLanguage();
  const { id } = useParams<{ id: string }>();
  
  useEffect(() => {
    console.log(`Project detail page loaded for project ID: ${id}`);
    // This is just for debugging, to verify the page loads properly
  }, [id]);
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">{translate('projects')}</h1>
        <ProjectDetails />
      </div>
    </Layout>
  );
};

export default ProjectDetail;
