# Admin Setup Guide

## Prerequisites

1. **Database Migrations**: Make sure all Supabase migrations have been run
2. **Admin User**: Create a user in Supabase Auth and assign admin role

## Step 1: Run Database Migrations

Go to your Supabase Dashboard → SQL Editor and run all migration files in order:

1. `supabase/migrations/20251218130131_7107ce0d-def4-4cd0-9936-f908e4ca8ae6.sql`
2. `supabase/migrations/20251219095425_c4626f04-d2e4-4b72-a8fa-2f6cd14d6913.sql`
3. `supabase/migrations/20251221095239_553adc35-f50a-4bd5-90fe-16253a6bfc65.sql`
4. `supabase/migrations/20251223070246_f48eeb48-f458-42fc-919e-23287abb56a3.sql`

## Step 2: Create Admin User

### Option A: Via Supabase Dashboard

1. Go to **Authentication → Users** in Supabase Dashboard
2. Click **"Add user"** → **"Create new user"**
3. Enter email and password
4. Copy the **User ID** (UUID)

### Option B: Via Supabase Auth API

The user will sign up through the admin login page, then you'll add them to `user_roles`.

## Step 3: Assign Admin Role

After creating the user, run this SQL in Supabase SQL Editor:

```sql
-- Replace 'USER_ID_HERE' with the actual user ID from auth.users
INSERT INTO public.user_roles (user_id, role)
VALUES ('USER_ID_HERE', 'admin')
ON CONFLICT (user_id, role) DO NOTHING;
```

To find the user ID:
1. Go to **Authentication → Users** in Supabase Dashboard
2. Click on the user
3. Copy the **UUID** from the user details

## Step 4: Verify Setup

1. Check that `user_roles` table exists:
   ```sql
   SELECT * FROM public.user_roles;
   ```

2. Verify your user has admin role:
   ```sql
   SELECT ur.*, au.email 
   FROM public.user_roles ur
   JOIN auth.users au ON ur.user_id = au.id
   WHERE ur.role = 'admin';
   ```

## Troubleshooting

### Admin route shows "Not Found" on Vercel

1. **Check `vercel.json` exists** - It should have routing rewrites
2. **Verify environment variables** in Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
3. **Redeploy** after adding environment variables

### "You don't have admin privileges" error

- The user exists in `auth.users` but not in `user_roles` table
- Run Step 3 to add the admin role

### "user_roles table does not exist" error

- Database migrations haven't been run
- Run Step 1 to execute all migrations

### Login works but dashboard doesn't load

- Check browser console for errors
- Verify RLS policies allow the user to read from `user_roles`
- The RLS policy "Users can view their own roles" should allow this

