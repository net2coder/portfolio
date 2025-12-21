-- Create storage bucket for images if not exists
INSERT INTO storage.buckets (id, name, public)
VALUES ('images', 'images', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage bucket for resume
INSERT INTO storage.buckets (id, name, public)
VALUES ('resume', 'resume', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage bucket for avatars
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for images bucket
CREATE POLICY "Public Access for Images" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'images');

CREATE POLICY "Admins can upload images" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'images' AND is_admin());

CREATE POLICY "Admins can update images" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'images' AND is_admin());

CREATE POLICY "Admins can delete images" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'images' AND is_admin());

-- Storage policies for resume bucket
CREATE POLICY "Public Access for Resume" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'resume');

CREATE POLICY "Admins can upload resume" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'resume' AND is_admin());

CREATE POLICY "Admins can update resume" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'resume' AND is_admin());

CREATE POLICY "Admins can delete resume" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'resume' AND is_admin());

-- Storage policies for avatars bucket
CREATE POLICY "Public Access for Avatars" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'avatars');

CREATE POLICY "Admins can upload avatars" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'avatars' AND is_admin());

CREATE POLICY "Admins can update avatars" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'avatars' AND is_admin());

CREATE POLICY "Admins can delete avatars" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'avatars' AND is_admin());

-- Create social_links table for CRUD operations
CREATE TABLE IF NOT EXISTS public.social_links (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  icon TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on social_links
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;

-- RLS policies for social_links
CREATE POLICY "Anyone can view social links" 
ON public.social_links 
FOR SELECT 
USING (true);

CREATE POLICY "Only admins can manage social links" 
ON public.social_links 
FOR ALL 
USING (is_admin());

-- Create sidebar_content table for contact email and other sidebar info
CREATE TABLE IF NOT EXISTS public.sidebar_content (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  value TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'text',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on sidebar_content
ALTER TABLE public.sidebar_content ENABLE ROW LEVEL SECURITY;

-- RLS policies for sidebar_content
CREATE POLICY "Anyone can view sidebar content" 
ON public.sidebar_content 
FOR SELECT 
USING (true);

CREATE POLICY "Only admins can manage sidebar content" 
ON public.sidebar_content 
FOR ALL 
USING (is_admin());

-- Insert default social links
INSERT INTO public.social_links (name, url, icon, sort_order) VALUES
('GitHub', 'https://github.com/net2coder', 'github', 1),
('LinkedIn', 'https://linkedin.com/in/net2coder', 'linkedin', 2),
('Twitter', 'https://twitter.com/net2coder', 'twitter', 3),
('Instagram', 'https://instagram.com/alok___kushwaha', 'instagram', 4),
('CodePen', 'https://codepen.io/net2coder', 'codepen', 5)
ON CONFLICT DO NOTHING;

-- Insert default sidebar content (email)
INSERT INTO public.sidebar_content (key, value, type, sort_order) VALUES
('email', 'hello@net2coder.dev', 'email', 1)
ON CONFLICT (key) DO NOTHING;

-- Create resume_info table for resume management
CREATE TABLE IF NOT EXISTS public.resume_info (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  file_url TEXT,
  file_name TEXT,
  uploaded_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on resume_info
ALTER TABLE public.resume_info ENABLE ROW LEVEL SECURITY;

-- RLS policies for resume_info
CREATE POLICY "Anyone can view resume info" 
ON public.resume_info 
FOR SELECT 
USING (true);

CREATE POLICY "Only admins can manage resume info" 
ON public.resume_info 
FOR ALL 
USING (is_admin());

-- Create trigger function for updated_at if not exists
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for updated_at
DROP TRIGGER IF EXISTS update_social_links_updated_at ON public.social_links;
CREATE TRIGGER update_social_links_updated_at
BEFORE UPDATE ON public.social_links
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_sidebar_content_updated_at ON public.sidebar_content;
CREATE TRIGGER update_sidebar_content_updated_at
BEFORE UPDATE ON public.sidebar_content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_resume_info_updated_at ON public.resume_info;
CREATE TRIGGER update_resume_info_updated_at
BEFORE UPDATE ON public.resume_info
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();