
import React from 'react';
import Layout from '@/components/Layout';
import AboutSection from '@/components/About';
import SkillsProgress from '@/components/SkillsProgress';
import DownloadableResume from '@/components/DownloadableResume';
import ProfessionalTimeline from '@/components/ProfessionalTimeline';

const About = () => {
  return (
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
  );
};

export default About;
