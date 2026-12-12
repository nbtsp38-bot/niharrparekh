export type ProjectCategory =
  | "motion"
  | "talking-head"
  | "promo"
  | "documentary";

export type Project = {
  id: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  description: string;
  meta: string;
  video: string;
  aspect: "9/16" | "16/9";
};

export const PROJECT_FILTERS: readonly {
  id: "all" | ProjectCategory;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "motion", label: "Motion Graphics" },
  { id: "talking-head", label: "Talking Head" },
  { id: "promo", label: "Promo Ads" },
  { id: "documentary", label: "Cinematic Documentary Style" },
];

export const PROJECTS: readonly Project[] = [
  {
    id: "motion-01",
    category: "motion",
    categoryLabel: "Motion Graphics",
    title: "Cinematic Motion Graphics",
    description:
      "Creative visual effects and animated elements designed to capture attention and tell stories.",
    meta: "Motion Graphics · 2026",
    video: "/videos/M_A_1.mp4",
    aspect: "9/16",
  },
  {
    id: "motion-02",
    category: "motion",
    categoryLabel: "Motion Graphics",
    title: "Kinetic Typography & Titles",
    description:
      "Dynamic titles and text graphics customized to elevate the style of video narratives.",
    meta: "Kinetic Typography · 2026",
    video: "/videos/M_A_2.mp4",
    aspect: "9/16",
  },
  {
    id: "motion-03",
    category: "motion",
    categoryLabel: "Motion Graphics",
    title: "VFX Compositing & Keying",
    description:
      "Seamless compositing, visual layering, and motion-tracked graphics for creator campaigns.",
    meta: "Motion Graphics · 2026",
    video: "/videos/M_A_3.mp4",
    aspect: "9/16",
  },
  {
    id: "motion-04",
    category: "motion",
    categoryLabel: "Motion Graphics",
    title: "Brand Logo Motion Design",
    description:
      "Animated icons, graphic reveals, and custom transitions built for modern digital creators.",
    meta: "Logo Animation · 2026",
    video: "/videos/M_A_4.mp4",
    aspect: "9/16",
  },
  {
    id: "motion-05",
    category: "motion",
    categoryLabel: "Motion Graphics",
    title: "3D Graphics & Render Cuts",
    description:
      "Stylized motion sequences and animated elements timed cleanly to sound design.",
    meta: "Motion Graphics · 2026",
    video: "/videos/M_A_5.mp4",
    aspect: "9/16",
  },
  {
    id: "motion-06",
    category: "motion",
    categoryLabel: "Motion Graphics",
    title: "Dynamic Visual Storytelling",
    description:
      "Layered motion graphics and smooth frame transitions built for high-retention vertical viewing.",
    meta: "Motion Graphics · 2026",
    video: "/videos/M_A_6.mp4",
    aspect: "9/16",
  },
  {
    id: "motion-07",
    category: "motion",
    categoryLabel: "Motion Graphics",
    title: "Rhythmic Motion & Transitions",
    description:
      "Beat-synced graphics, animated callouts, and polished visual pacing across every scene.",
    meta: "Motion Graphics · 2026",
    video: "/videos/M_A_7.mp4",
    aspect: "9/16",
  },
  {
    id: "motion-08",
    category: "motion",
    categoryLabel: "Motion Graphics",
    title: "Editorial Motion Showcase",
    description:
      "Custom animated sequences combining typography, UI overlays, and crisp visual effects.",
    meta: "Motion Graphics · 2026",
    video: "/videos/M_A_8.mp4",
    aspect: "9/16",
  },
  {
    id: "short-01",
    category: "talking-head",
    categoryLabel: "Talking Head",
    title: "High-Retention Instagram Reel",
    description:
      "Engagement-first vertical cut featuring hooks, pacing, and visual subtitles that drive watch time.",
    meta: "Talking Head · 2026",
    video: "/videos/short_001_1.mp4",
    aspect: "9/16",
  },
  {
    id: "short-02",
    category: "talking-head",
    categoryLabel: "Talking Head",
    title: "Story-Driven TikTok Cut",
    description:
      "Cinematic vertical format with pacing customized around the creator's voice and brand identity.",
    meta: "Talking Head · 2026",
    video: "/videos/short_002.mp4",
    aspect: "9/16",
  },
  {
    id: "promo-01",
    category: "promo",
    categoryLabel: "Promo Ads",
    title: "Product Promo Social Ad",
    description:
      "Ad cut structured around fast pacing, call-to-action overlays, and high-impact hooks.",
    meta: "Promo Ad · 2026",
    video: "/videos/O_S_1n.mp4",
    aspect: "9/16",
  },
  {
    id: "promo-02",
    category: "promo",
    categoryLabel: "Promo Ads",
    title: "Product Showcase Ad II",
    description:
      "Conversion-focused vertical ad highlighting product features with crisp motion callouts.",
    meta: "Promo Ad · 2026",
    video: "/videos/O_S_2.mp4",
    aspect: "9/16",
  },
  {
    id: "promo-03",
    category: "promo",
    categoryLabel: "Promo Ads",
    title: "Product Showcase Ad III",
    description:
      "Hook-driven promotional edit designed to stop the scroll and spotlight key benefits.",
    meta: "Promo Ad · 2026",
    video: "/videos/O_S_3.mp4",
    aspect: "9/16",
  },
  {
    id: "promo-04",
    category: "promo",
    categoryLabel: "Promo Ads",
    title: "Product Showcase Ad IV",
    description:
      "Fast-paced commercial reel with clean product framing, sound cues, and kinetic captions.",
    meta: "Promo Ad · 2026",
    video: "/videos/O_S_4.mp4",
    aspect: "9/16",
  },
  {
    id: "promo-05",
    category: "promo",
    categoryLabel: "Promo Ads",
    title: "Product Showcase Ad V",
    description:
      "Short-form brand ad crafted with sharp cuts and product-first visual storytelling.",
    meta: "Promo Ad · 2026",
    video: "/videos/O_S_5.mp4",
    aspect: "9/16",
  },
  {
    id: "promo-06",
    category: "promo",
    categoryLabel: "Promo Ads",
    title: "Product Showcase Ad VI",
    description:
      "Vertical performance ad combining dynamic transitions, B-roll highlights, and clear CTAs.",
    meta: "Promo Ad · 2026",
    video: "/videos/O_S_6.mp4",
    aspect: "9/16",
  },
  {
    id: "promo-07",
    category: "promo",
    categoryLabel: "Promo Ads",
    title: "Product Showcase Ad VII",
    description:
      "Detailed product feature breakdown edited for high retention across social feeds.",
    meta: "Promo Ad · 2026",
    video: "/videos/O_S_7.mp4",
    aspect: "9/16",
  },
  {
    id: "promo-08",
    category: "promo",
    categoryLabel: "Promo Ads",
    title: "Product Showcase Ad VIII",
    description:
      "Tight, energetic commercial cut built around visual rhythm and brand messaging.",
    meta: "Promo Ad · 2026",
    video: "/videos/O_S_8.mp4",
    aspect: "9/16",
  },
  {
    id: "promo-09",
    category: "promo",
    categoryLabel: "Promo Ads",
    title: "Brand Product Launch Ad",
    description:
      "Vertical launch commercial with punchy pacing, product close-ups, and clean motion overlays.",
    meta: "Promo Ad · 2026",
    video: "/videos/K_L_J_1n.mp4",
    aspect: "9/16",
  },
  {
    id: "short-03",
    category: "documentary",
    categoryLabel: "Cinematic Documentary Style",
    title: "Educational Explainer Short",
    description:
      "Complex informational video condensed into a dynamic short with graphics, cues, and sound design.",
    meta: "Cinematic Documentary · 2025",
    video: "/videos/short_003.mp4",
    aspect: "9/16",
  },
  {
    id: "short-04",
    category: "documentary",
    categoryLabel: "Cinematic Documentary Style",
    title: "Kinetic Text Social Campaign",
    description:
      "Visual-heavy vertical cut built around sound design cues and responsive subtitle graphics.",
    meta: "Cinematic Documentary · 2026",
    video: "/videos/short_02.mp4",
    aspect: "9/16",
  },
  {
    id: "short-05",
    category: "documentary",
    categoryLabel: "Cinematic Documentary Style",
    title: "Cinematic Lifestyle Reel",
    description:
      "Atmospheric pacing, curated soundtrack editing, and detailed color grades for personal brands.",
    meta: "Cinematic Documentary · 2026",
    video: "/videos/short_05.mp4",
    aspect: "9/16",
  },
  {
    id: "short-06",
    category: "documentary",
    categoryLabel: "Cinematic Documentary Style",
    title: "Docu-Style Creator Cut",
    description:
      "Mini-documentary formatting with optimized pacing, soundscapes, and supportive B-roll cuts.",
    meta: "Cinematic Documentary · 2026",
    video: "/videos/short_06.mp4",
    aspect: "9/16",
  },
];
