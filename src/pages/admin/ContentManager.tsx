import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import HeroEditor from '@/components/admin/HeroEditor';
import AboutEditor from '@/components/admin/AboutEditor';
import ContactEditor from '@/components/admin/ContactEditor';
import ExperienceEditor from '@/components/admin/ExperienceEditor';
import SkillsEditor from '@/components/admin/SkillsEditor';
import SocialLinksEditor from '@/components/admin/SocialLinksEditor';
import SidebarContentEditor from '@/components/admin/SidebarContentEditor';
import ResumeEditor from '@/components/admin/ResumeEditor';

const ContentManager: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Content Manager</h1>
        <p className="text-muted-foreground">Edit your portfolio content</p>
      </div>

      <Tabs defaultValue="hero" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 lg:grid-cols-9 mb-6">
          <TabsTrigger value="hero">Hero</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
          <TabsTrigger value="social">Social Links</TabsTrigger>
          <TabsTrigger value="sidebar">Sidebar</TabsTrigger>
          <TabsTrigger value="resume">Resume</TabsTrigger>
        </TabsList>

        <TabsContent value="hero">
          <HeroEditor />
        </TabsContent>
        <TabsContent value="about">
          <AboutEditor />
        </TabsContent>
        <TabsContent value="experience">
          <ExperienceEditor />
        </TabsContent>
        <TabsContent value="skills">
          <SkillsEditor />
        </TabsContent>
        <TabsContent value="contact">
          <ContactEditor />
        </TabsContent>
        <TabsContent value="social">
          <SocialLinksEditor />
        </TabsContent>
        <TabsContent value="sidebar">
          <SidebarContentEditor />
        </TabsContent>
        <TabsContent value="resume">
          <ResumeEditor />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ContentManager;
