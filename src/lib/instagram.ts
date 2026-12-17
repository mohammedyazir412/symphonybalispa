import { site } from "@/data/site";

export interface InstagramStats {
  followers: number;
  posts: number;
}

// Last known numbers (17 Dec 2026), used only when Instagram can't be read.
const FALLBACK: InstagramStats = { followers: 1178, posts: 218 };

/**
 * Reads the follower and post counts from Instagram's public profile embed at
 * build time; the nightly rebuild keeps them fresh. Never fails the build.
 */
export async function getInstagramStats(): Promise<InstagramStats> {
  try {
    const res = await fetch(`${site.social.instagram}/embed/`, {
      next: { revalidate: 3600 },
      headers: { "User-Agent": "SymphonyBaliSpaSiteBuilder/1.0" },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const read = (key: string) =>
      Number(html.match(new RegExp(`${key}\\\\*":\\s*(\\d+)`))?.[1]);
    const followers = read("followers_count");
    const posts = read("posts_count");
    if (!followers || !posts) throw new Error("counts not found in the page");
    console.log(`Instagram stats: ${followers} followers, ${posts} posts`);
    return { followers, posts };
  } catch (err) {
    console.warn("Instagram stats unavailable, using last known numbers:", err);
    return FALLBACK;
  }
}
