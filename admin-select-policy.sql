-- Let the authenticated admin view drafts as well as published videos.
-- Public visitors still see only rows where published = true.
CREATE POLICY "Admin can view all videos"
ON public.videos
FOR SELECT
TO authenticated
USING (
  auth.uid() = 'f4d898a7-58a7-4f07-8b3b-d2fc629b3de4'::uuid
);
