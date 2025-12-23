import { supabase } from "@/integrations/supabase/client";

// Types
export interface HeroContent {
  greeting: string;
  name: string;
  tagline: string;
  description: string;
  cta_text: string;
  avatar_url: string;
}

export interface AboutContent {
  title: string;
  paragraphs: string[];
  image_url: string;
}

export interface ContactContent {
  title: string;
  subtitle: string;
  description: string;
  email: string;
  location: string;
  availability: string;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  date_range: string;
  responsibilities: string[];
  location: string;
  technologies: string[];
  sort_order: number;
}

export interface Skill {
  id: string;
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools';
  sort_order: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  long_description?: string;
  technologies: string[];
  tags: string[];
  github?: string;
  external?: string;
  image?: string;
  category: string;
  featured: boolean;
  features?: string[];
  challenges?: string[];
  solutions?: string[];
  team?: string[];
  gallery_images?: string[];
  timeline?: string;
  client_name?: string;
  client_industry?: string;
  testimonial?: string;
  video_url?: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

// Site Content Functions
export const getSiteContent = async <T>(section: string): Promise<T | null> => {
  const { data, error } = await supabase
    .from('site_content')
    .select('content')
    .eq('section', section)
    .maybeSingle();
  
  if (error) {
    console.error('Error fetching site content:', error);
    return null;
  }
  
  return data?.content as T || null;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const updateSiteContent = async <T extends Record<string, any>>(section: string, content: T): Promise<boolean> => {
  const { error } = await supabase
    .from('site_content')
    .upsert({ 
      section, 
      content,
      updated_at: new Date().toISOString()
    }, { 
      onConflict: 'section' 
    });
  
  if (error) {
    console.error('Error updating site content:', error);
    return false;
  }
  
  return true;
};

// Experience Functions
export const getExperiences = async (): Promise<Experience[]> => {
  const { data, error } = await supabase
    .from('experiences')
    .select('*')
    .order('sort_order', { ascending: true });
  
  if (error) {
    console.error('Error fetching experiences:', error);
    return [];
  }
  
  return data || [];
};

export const createExperience = async (experience: Omit<Experience, 'id'>): Promise<Experience | null> => {
  const { data, error } = await supabase
    .from('experiences')
    .insert(experience)
    .select()
    .single();
  
  if (error) {
    console.error('Error creating experience:', error);
    return null;
  }
  
  return data;
};

export const updateExperience = async (id: string, experience: Partial<Experience>): Promise<boolean> => {
  const { error } = await supabase
    .from('experiences')
    .update(experience)
    .eq('id', id);
  
  if (error) {
    console.error('Error updating experience:', error);
    return false;
  }
  
  return true;
};

export const deleteExperience = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('experiences')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error deleting experience:', error);
    return false;
  }
  
  return true;
};

// Skills Functions
export const getSkills = async (): Promise<Skill[]> => {
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .order('sort_order', { ascending: true });
  
  if (error) {
    console.error('Error fetching skills:', error);
    return [];
  }
  
  return (data || []).map(skill => ({
    ...skill,
    category: skill.category as 'frontend' | 'backend' | 'tools'
  }));
};

export const createSkill = async (skill: Omit<Skill, 'id'>): Promise<Skill | null> => {
  const { data, error } = await supabase
    .from('skills')
    .insert(skill)
    .select()
    .single();
  
  if (error) {
    console.error('Error creating skill:', error);
    return null;
  }
  
  return data ? { ...data, category: data.category as 'frontend' | 'backend' | 'tools' } : null;
};

export const updateSkill = async (id: string, skill: Partial<Skill>): Promise<boolean> => {
  const { error } = await supabase
    .from('skills')
    .update(skill)
    .eq('id', id);
  
  if (error) {
    console.error('Error updating skill:', error);
    return false;
  }
  
  return true;
};

export const deleteSkill = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('skills')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error deleting skill:', error);
    return false;
  }
  
  return true;
};

// Projects Functions
export const getProjects = async (): Promise<Project[]> => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true });
  
  if (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
  
  return data || [];
};

export const getFeaturedProjects = async (): Promise<Project[]> => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('featured', true)
    .order('sort_order', { ascending: true });
  
  if (error) {
    console.error('Error fetching featured projects:', error);
    return [];
  }
  
  return data || [];
};

export const getProjectById = async (id: string): Promise<Project | null> => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  
  if (error) {
    console.error('Error fetching project:', error);
    return null;
  }
  
  return data;
};

export const createProject = async (project: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project | null> => {
  const { data, error } = await supabase
    .from('projects')
    .insert(project)
    .select()
    .single();
  
  if (error) {
    console.error('Error creating project:', error);
    return null;
  }
  
  return data;
};

export const updateProject = async (id: string, project: Partial<Project>): Promise<boolean> => {
  const { error } = await supabase
    .from('projects')
    .update(project)
    .eq('id', id);
  
  if (error) {
    console.error('Error updating project:', error);
    return false;
  }
  
  return true;
};

export const deleteProject = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error deleting project:', error);
    return false;
  }
  
  return true;
};

// Contact Messages Functions
export const getContactMessages = async (): Promise<ContactMessage[]> => {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Error fetching contact messages:', error);
    return [];
  }
  
  return data || [];
};

export const submitContactMessage = async (message: Omit<ContactMessage, 'id' | 'is_read' | 'created_at'>): Promise<boolean> => {
  const { error } = await supabase
    .from('contact_messages')
    .insert(message);
  
  if (error) {
    console.error('Error submitting contact message:', error);
    return false;
  }
  
  return true;
};

export const markMessageAsRead = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('contact_messages')
    .update({ is_read: true })
    .eq('id', id);
  
  if (error) {
    console.error('Error marking message as read:', error);
    return false;
  }
  
  return true;
};

export const deleteContactMessage = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('contact_messages')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error deleting contact message:', error);
    return false;
  }
  
  return true;
};
