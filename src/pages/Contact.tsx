import React from 'react';
import Layout from '@/components/Layout';
import ContactSection from '@/components/Contact';
import SEO from '@/components/SEO';

const Contact = () => {
  return (
    <>
      <SEO
        title="Contact Me | Alok Kumar - Full Stack Developer | net2coder"
        description="Get in touch with Alok Kumar for freelance projects, full-time opportunities, or collaborations. Available for React, TypeScript, and full stack development projects."
        keywords="contact developer, hire full stack developer, freelance developer, React developer for hire, software engineer contact"
        url="https://www.net2coder.in/contact"
      />
      <Layout>
        <ContactSection />
      </Layout>
    </>
  );
};

export default Contact;
