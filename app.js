// Shared Supabase client and helpers for VibeTube.
const VIBE = window.VIBETUBE_CONFIG;
if (!window.supabase || !VIBE) throw new Error("Supabase library or config is missing.");
const db = window.supabase.createClient(VIBE.supabaseUrl, VIBE.supabasePublishableKey);

function publicFileUrl(path) {
  if (!path) return "";
  return db.storage.from(VIBE.bucket).getPublicUrl(path).data.publicUrl;
}
function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}
function formatDate(value) {
  return value ? new Date(value).toLocaleDateString() : "";
}
async function fetchPublishedVideos() {
  const { data, error } = await db.from("videos")
    .select("id,title,description,category,storage_path,thumbnail_path,published,created_at")
    .eq("published", true).order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}
