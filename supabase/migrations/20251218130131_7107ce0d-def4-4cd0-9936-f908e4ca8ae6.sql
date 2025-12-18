
-- Site content table for hero, about, and contact sections
CREATE TABLE public.site_content (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  section TEXT NOT NULL UNIQUE,
  content JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Experiences table
CREATE TABLE public.experiences (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  company TEXT NOT NULL,
  title TEXT NOT NULL,
  date_range TEXT NOT NULL,
  responsibilities TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Skills table
CREATE TABLE public.skills (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 50,
  category TEXT NOT NULL CHECK (category IN ('frontend', 'backend', 'tools')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Projects table (migrating from Firebase)
CREATE TABLE public.projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  long_description TEXT,
  technologies TEXT[] NOT NULL DEFAULT '{}',
  tags TEXT[] NOT NULL DEFAULT '{}',
  github TEXT,
  external TEXT,
  image TEXT,
  category TEXT NOT NULL DEFAULT 'Full Stack',
  featured BOOLEAN NOT NULL DEFAULT false,
  features TEXT[] DEFAULT '{}',
  challenges TEXT[] DEFAULT '{}',
  solutions TEXT[] DEFAULT '{}',
  team TEXT[] DEFAULT '{}',
  gallery_images TEXT[] DEFAULT '{}',
  timeline TEXT,
  client_name TEXT,
  client_industry TEXT,
  testimonial TEXT,
  video_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Contact messages table
CREATE TABLE public.contact_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public read policies (anyone can view the portfolio)
CREATE POLICY "Anyone can view site content" ON public.site_content FOR SELECT USING (true);
CREATE POLICY "Anyone can view experiences" ON public.experiences FOR SELECT USING (true);
CREATE POLICY "Anyone can view skills" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Anyone can view projects" ON public.projects FOR SELECT USING (true);

-- Public can submit contact messages
CREATE POLICY "Anyone can submit contact messages" ON public.contact_messages FOR INSERT WITH CHECK (true);

-- Admin policies (for authenticated users)
CREATE POLICY "Authenticated users can manage site content" ON public.site_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage experiences" ON public.experiences FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage skills" ON public.skills FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage projects" ON public.projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage contact messages" ON public.contact_messages FOR ALL USING (auth.role() = 'authenticated');

-- Function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Triggers for automatic timestamp updates
CREATE TRIGGER update_site_content_updated_at BEFORE UPDATE ON public.site_content FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_experiences_updated_at BEFORE UPDATE ON public.experiences FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_skills_updated_at BEFORE UPDATE ON public.skills FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default site content
INSERT INTO public.site_content (section, content) VALUES 
('hero', '{
  "greeting": "Hi, my name is",
  "name": "Alok Kumar",
  "tagline": "I build things for the web.",
  "description": "I''m a software engineer specializing in building exceptional digital experiences. Currently, I''m focused on building accessible, human-centered products.",
  "cta_text": "Check out my work!",
  "avatar_url": "https://github.com/net2coder.png"
}'::jsonb),
('about', '{
  "title": "About Me",
  "paragraphs": [
    "Hello! I''m Alok, a passionate software developer with expertise in creating digital experiences that are both functional and beautiful.",
    "My journey in web development started in 2015 when I discovered my passion for building things that live on the internet. Since then, I''ve been continuously learning and expanding my skill set to stay at the forefront of modern web development.",
    "I''ve had the privilege of working with various teams and clients, from startups to large corporations, helping them achieve their digital goals through clean, efficient code and user-centric design."
  ],
  "image_url": "https://avatars.githubusercontent.com/u/166150166?v=4"
}'::jsonb),
('contact', '{
  "title": "Get In Touch",
  "subtitle": "04. What''s Next?",
  "description": "I''m currently looking for new opportunities. Whether you have a question or just want to say hi, I''ll try my best to get back to you!",
  "email": "hello@net2coder.dev",
  "location": "New Delhi, India",
  "availability": "Open to freelance and full-time opportunities"
}'::jsonb);

-- Insert default experiences
INSERT INTO public.experiences (company, title, date_range, responsibilities, sort_order) VALUES
('Google', 'Senior Software Engineer', 'January 2021 - Present', ARRAY['Led the development of multiple features for Google Cloud Platform using React, TypeScript, and Go', 'Optimized front-end performance resulting in 30% faster load times', 'Mentored junior developers and conducted code reviews to maintain high code quality', 'Collaborated with product and design teams to implement new features and improvements'], 1),
('Microsoft', 'Full Stack Developer', 'June 2018 - December 2020', ARRAY['Developed and maintained web applications using React, Node.js, and SQL Server', 'Implemented CI/CD pipelines using Azure DevOps to streamline deployment processes', 'Built RESTful APIs consumed by front-end applications and mobile clients', 'Participated in agile development processes, including daily stand-ups and sprint planning'], 2),
('Facebook', 'Front-End Engineer', 'August 2016 - May 2018', ARRAY['Designed and implemented user interfaces using React and Redux', 'Collaborated with UX designers to create responsive and accessible web applications', 'Wrote unit and integration tests using Jest and React Testing Library', 'Participated in code reviews and provided constructive feedback to team members'], 3),
('Startup Inc.', 'Junior Developer', 'January 2015 - July 2016', ARRAY['Developed responsive websites using HTML, CSS, and JavaScript', 'Assisted in the development of a custom CMS using PHP and MySQL', 'Collaborated with the design team to implement UI/UX improvements', 'Participated in client meetings to gather requirements and provide technical insights'], 4);

-- Insert default skills
INSERT INTO public.skills (name, level, category, sort_order) VALUES
('React', 95, 'frontend', 1),
('JavaScript', 90, 'frontend', 2),
('TypeScript', 85, 'frontend', 3),
('HTML & CSS', 90, 'frontend', 4),
('Next.js', 80, 'frontend', 5),
('Tailwind CSS', 85, 'frontend', 6),
('Node.js', 85, 'backend', 1),
('Express', 80, 'backend', 2),
('MongoDB', 75, 'backend', 3),
('PostgreSQL', 70, 'backend', 4),
('GraphQL', 65, 'backend', 5),
('Firebase', 75, 'backend', 6),
('Git', 85, 'tools', 1),
('Docker', 70, 'tools', 2),
('Testing (Jest/RTL)', 75, 'tools', 3),
('CI/CD', 65, 'tools', 4),
('AWS', 60, 'tools', 5),
('Figma', 70, 'tools', 6);
