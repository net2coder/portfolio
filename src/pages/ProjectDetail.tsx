import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import ProjectDetails from '@/components/ProjectDetails';
import SEO from '@/components/SEO';
import { useParams } from 'react-router-dom';
import { getProjectById } from '@/services/projectService';

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [projectTitle, setProjectTitle] = useState<string>('Project');
  const [projectDescription, setProjectDescription] = useState<string>('');

  useEffect(() => {
    if (id) {
      getProjectById(id).then((project) => {
        if (project) {
          setProjectTitle(project.title);
          setProjectDescription(project.description);
        }
      });
    }
  }, [id]);

  return (
    <>
      <SEO
        title={`${projectTitle} | Project - Alok Kumar | net2coder`}
        description={projectDescription || `View ${projectTitle}, a project by Alok Kumar, full stack developer. Built with modern web technologies.`}
        keywords={`${projectTitle}, web development project, React project, full stack project, portfolio project`}
        url={`https://www.net2coder.in/project/${id}`}
      />
      <Layout>
        <ProjectDetails />
      </Layout>
    </>
  );
};

export default ProjectDetail;
