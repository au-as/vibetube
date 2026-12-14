VIBETUBE CLOUD VERSION — GITHUB PAGES + SUPABASE

FILES
- index.html : public user video gallery and player
- admin.html : separate admin login and video manager
- config.js  : Supabase project URL, publishable key, configured admin user ID
- app.js     : shared Supabase client/helpers
- style.css  : shared dark/orange theme

DEPLOY
1. Replace the old VibeTube website files in your GitHub repository with ALL files in this folder.
2. Commit and push to the branch/folder configured for GitHub Pages.
3. Open the deployed user page: https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
4. Admin page: https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/admin.html
5. Sign in using the email and password for the Supabase Auth user whose UID was configured as the admin.

SUPABASE SETTINGS ASSUMED
- Storage bucket name: videos
- Bucket is public (so public visitors can stream/download files by URL).
- Run admin-select-policy.sql once in Supabase SQL Editor so the admin can see drafts as well as published videos.
- public.videos table columns: id, title, description, category, storage_path, thumbnail_path, published, created_at
- RLS policies created in prior setup: public SELECT only where published=true; admin INSERT/UPDATE/DELETE on videos; admin INSERT/UPDATE/DELETE on storage.objects, restricted to the configured admin UUID.
- Admin UUID: f4d898a7-58a7-4f07-8b3b-d2fc629b3de4

IMPORTANT
- config.js contains a Supabase publishable key. This key is intended to be visible in frontend code. Never put a Supabase secret/service_role key or database password in this repository.
- Security depends on the Supabase RLS policies and Storage policies, not on hiding the publishable key.
- This implementation limits a single video file to 50 MB and uses standard Supabase Storage uploads. For larger videos, implement resumable/TUS uploads and check your plan's file-size/storage/egress limits.
- Public bucket means anyone who obtains a file URL can view the file. Do not upload private or non-consensual material.
- GitHub Pages is static hosting. Supabase stores the shared database records and video files.
- The admin password is never stored in this repository; authentication is handled by Supabase Auth.
