-- Add location and technologies columns to experiences table
ALTER TABLE public.experiences ADD COLUMN IF NOT EXISTS location text DEFAULT '';
ALTER TABLE public.experiences ADD COLUMN IF NOT EXISTS technologies text[] DEFAULT '{}'::text[];