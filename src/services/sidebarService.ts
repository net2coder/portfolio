import { supabase } from "@/integrations/supabase/client";

// Types
export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SidebarContent {
  id: string;
  key: string;
  value: string;
  type: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ResumeInfo {
  id: string;
  file_url: string | null;
  file_name: string | null;
  uploaded_at: string | null;
  created_at: string;
  updated_at: string;
}

// Social Links Functions
export const getSocialLinks = async (): Promise<SocialLink[]> => {
  const { data, error } = await supabase
    .from('social_links')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
  
  if (error) {
    console.error('Error fetching social links:', error);
    return [];
  }
  
  return data || [];
};

export const getAllSocialLinks = async (): Promise<SocialLink[]> => {
  const { data, error } = await supabase
    .from('social_links')
    .select('*')
    .order('sort_order', { ascending: true });
  
  if (error) {
    console.error('Error fetching all social links:', error);
    return [];
  }
  
  return data || [];
};

export const createSocialLink = async (link: Omit<SocialLink, 'id' | 'created_at' | 'updated_at'>): Promise<SocialLink | null> => {
  const { data, error } = await supabase
    .from('social_links')
    .insert(link)
    .select()
    .single();
  
  if (error) {
    console.error('Error creating social link:', error);
    return null;
  }
  
  return data;
};

export const updateSocialLink = async (id: string, link: Partial<SocialLink>): Promise<boolean> => {
  const { error } = await supabase
    .from('social_links')
    .update(link)
    .eq('id', id);
  
  if (error) {
    console.error('Error updating social link:', error);
    return false;
  }
  
  return true;
};

export const deleteSocialLink = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('social_links')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error deleting social link:', error);
    return false;
  }
  
  return true;
};

// Sidebar Content Functions
export const getSidebarContent = async (): Promise<SidebarContent[]> => {
  const { data, error } = await supabase
    .from('sidebar_content')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
  
  if (error) {
    console.error('Error fetching sidebar content:', error);
    return [];
  }
  
  return data || [];
};

export const getSidebarContentByKey = async (key: string): Promise<SidebarContent | null> => {
  const { data, error } = await supabase
    .from('sidebar_content')
    .select('*')
    .eq('key', key)
    .maybeSingle();
  
  if (error) {
    console.error('Error fetching sidebar content by key:', error);
    return null;
  }
  
  return data;
};

export const getAllSidebarContent = async (): Promise<SidebarContent[]> => {
  const { data, error } = await supabase
    .from('sidebar_content')
    .select('*')
    .order('sort_order', { ascending: true });
  
  if (error) {
    console.error('Error fetching all sidebar content:', error);
    return [];
  }
  
  return data || [];
};

export const createSidebarContent = async (content: Omit<SidebarContent, 'id' | 'created_at' | 'updated_at'>): Promise<SidebarContent | null> => {
  const { data, error } = await supabase
    .from('sidebar_content')
    .insert(content)
    .select()
    .single();
  
  if (error) {
    console.error('Error creating sidebar content:', error);
    return null;
  }
  
  return data;
};

export const updateSidebarContent = async (id: string, content: Partial<SidebarContent>): Promise<boolean> => {
  const { error } = await supabase
    .from('sidebar_content')
    .update(content)
    .eq('id', id);
  
  if (error) {
    console.error('Error updating sidebar content:', error);
    return false;
  }
  
  return true;
};

export const deleteSidebarContent = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('sidebar_content')
    .delete()
    .eq('id', id);
  
  if (error) {
    console.error('Error deleting sidebar content:', error);
    return false;
  }
  
  return true;
};

// Resume Functions
export const getResumeInfo = async (): Promise<ResumeInfo | null> => {
  const { data, error } = await supabase
    .from('resume_info')
    .select('*')
    .maybeSingle();
  
  if (error) {
    console.error('Error fetching resume info:', error);
    return null;
  }
  
  return data;
};

export const uploadResume = async (file: File): Promise<string | null> => {
  try {
    const fileExtension = file.name.split('.').pop();
    const fileName = `resume.${fileExtension}`;
    const filePath = fileName;
    
    // Delete existing resume if any
    await supabase.storage
      .from('resume')
      .remove([filePath]);
    
    // Upload new resume
    const { error: uploadError } = await supabase.storage
      .from('resume')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true
      });
    
    if (uploadError) {
      throw uploadError;
    }
    
    // Get the public URL
    const { data: urlData } = supabase.storage
      .from('resume')
      .getPublicUrl(filePath);
    
    // Update or insert resume info
    const existingResume = await getResumeInfo();
    
    if (existingResume) {
      await supabase
        .from('resume_info')
        .update({
          file_url: urlData.publicUrl,
          file_name: file.name,
          uploaded_at: new Date().toISOString()
        })
        .eq('id', existingResume.id);
    } else {
      await supabase
        .from('resume_info')
        .insert({
          file_url: urlData.publicUrl,
          file_name: file.name,
          uploaded_at: new Date().toISOString()
        });
    }
    
    return urlData.publicUrl;
  } catch (error) {
    console.error('Error uploading resume:', error);
    return null;
  }
};

export const deleteResume = async (): Promise<boolean> => {
  try {
    const resumeInfo = await getResumeInfo();
    
    if (resumeInfo && resumeInfo.file_url) {
      // Extract file path from URL
      const url = new URL(resumeInfo.file_url);
      const pathParts = url.pathname.split('/storage/v1/object/public/resume/');
      
      if (pathParts.length >= 2) {
        const filePath = pathParts[1];
        await supabase.storage
          .from('resume')
          .remove([filePath]);
      }
    }
    
    // Update resume info
    if (resumeInfo) {
      await supabase
        .from('resume_info')
        .update({
          file_url: null,
          file_name: null,
          uploaded_at: null
        })
        .eq('id', resumeInfo.id);
    }
    
    return true;
  } catch (error) {
    console.error('Error deleting resume:', error);
    return false;
  }
};

// Avatar Upload Function
export const uploadAvatar = async (file: File): Promise<string | null> => {
  try {
    const fileExtension = file.name.split('.').pop();
    const fileName = `admin-avatar.${fileExtension}`;
    const filePath = fileName;
    
    // Delete existing avatar if any
    await supabase.storage
      .from('avatars')
      .remove([filePath]);
    
    // Upload new avatar
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true
      });
    
    if (uploadError) {
      throw uploadError;
    }
    
    // Get the public URL
    const { data: urlData } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);
    
    return urlData.publicUrl;
  } catch (error) {
    console.error('Error uploading avatar:', error);
    return null;
  }
};
