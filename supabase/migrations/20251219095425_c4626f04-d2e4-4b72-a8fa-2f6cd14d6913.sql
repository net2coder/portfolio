-- Create enum for app roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- Create user_roles table for proper role management
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles (prevents recursive RLS)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create security definer function to check if user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role = 'admin'
  )
$$;

-- RLS policies for user_roles table
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Only admins can manage roles"
ON public.user_roles
FOR ALL
USING (public.is_admin());

-- Drop existing RLS policies and recreate with proper admin checks
-- Contact messages
DROP POLICY IF EXISTS "Anyone can submit contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Authenticated users can manage contact messages" ON public.contact_messages;

CREATE POLICY "Anyone can submit contact messages"
ON public.contact_messages
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Only admins can read contact messages"
ON public.contact_messages
FOR SELECT
USING (public.is_admin());

CREATE POLICY "Only admins can update contact messages"
ON public.contact_messages
FOR UPDATE
USING (public.is_admin());

CREATE POLICY "Only admins can delete contact messages"
ON public.contact_messages
FOR DELETE
USING (public.is_admin());

-- Site content - drop and recreate with admin-only write access
DROP POLICY IF EXISTS "Anyone can view site content" ON public.site_content;
DROP POLICY IF EXISTS "Authenticated users can manage site content" ON public.site_content;

CREATE POLICY "Anyone can view site content"
ON public.site_content
FOR SELECT
USING (true);

CREATE POLICY "Only admins can manage site content"
ON public.site_content
FOR ALL
USING (public.is_admin());

-- Experiences - drop and recreate with admin-only write access
DROP POLICY IF EXISTS "Anyone can view experiences" ON public.experiences;
DROP POLICY IF EXISTS "Authenticated users can manage experiences" ON public.experiences;

CREATE POLICY "Anyone can view experiences"
ON public.experiences
FOR SELECT
USING (true);

CREATE POLICY "Only admins can manage experiences"
ON public.experiences
FOR ALL
USING (public.is_admin());

-- Skills - drop and recreate with admin-only write access
DROP POLICY IF EXISTS "Anyone can view skills" ON public.skills;
DROP POLICY IF EXISTS "Authenticated users can manage skills" ON public.skills;

CREATE POLICY "Anyone can view skills"
ON public.skills
FOR SELECT
USING (true);

CREATE POLICY "Only admins can manage skills"
ON public.skills
FOR ALL
USING (public.is_admin());

-- Projects - drop and recreate with admin-only write access
DROP POLICY IF EXISTS "Anyone can view projects" ON public.projects;
DROP POLICY IF EXISTS "Authenticated users can manage projects" ON public.projects;

CREATE POLICY "Anyone can view projects"
ON public.projects
FOR SELECT
USING (true);

CREATE POLICY "Only admins can manage projects"
ON public.projects
FOR ALL
USING (public.is_admin());