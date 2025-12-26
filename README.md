## Portfolio – net2coder

This is the source code for the `net2coder` portfolio, built with React, TypeScript, Vite, Tailwind CSS, and shadcn-ui, with content and contact data stored in Supabase.

### Running the project locally

1. **Install dependencies**
   ```sh
   npm install
   ```
2. **Start the dev server**
   ```sh
   npm run dev
   ```

The app will start on `http://localhost:5173` by default (or the port shown in your terminal).

### Supabase setup

- **Create a Supabase project** in your Supabase dashboard.
- In the project **Settings → API**, copy your:
  - Project URL (e.g., `https://your-project-ref.supabase.co`)
  - `anon` public API key (safe to expose in frontend)
- Create a `.env` file in the project root:
  ```sh
  VITE_SUPABASE_URL=https://your-project-ref.supabase.co
  VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key-here
  ```
- **Note:** The app only requires `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. If you have `VITE_SUPABASE_PROJECT_ID`, it's optional and not currently used.
- The frontend uses the typed client from `src/integrations/supabase/client.ts` and `src/integrations/supabase/types.ts`.

### Supabase edge function – contact form

- The contact form posts to the `submit-contact` edge function defined in `supabase/functions/submit-contact/index.ts`.
- To deploy it from the project root (with the Supabase CLI installed and linked to your project):
  ```sh
  supabase functions deploy submit-contact --project-ref cjuzpaividdvqrucltjm
  ```
- Make sure the environment variables `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are configured for that function in the Supabase dashboard.

### Tech stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn-ui
- Supabase (database + edge functions)
