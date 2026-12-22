export type ToolEntry = {
  name: string;
  category: "3D & Creative Assets" | "Audio, Voice & Video" | "Everyday AI & Building Without Code";
  href: string;
  bestFor: string;
  watchOutFor: string;
  verdict: string;
  /** Flip to "affiliate" only after joining the official programme and swapping in the tracking URL. */
  linkType: "direct" | "affiliate";
  /** Optional current promo/discount deal paired with the tracking URL. */
  deal?: string;
};

export const toolCategories = [
  "3D & Creative Assets",
  "Audio, Voice & Video",
  "Everyday AI & Building Without Code",
] as const;

export const tools: ToolEntry[] = [
  {
    name: "Tripo3D",
    category: "3D & Creative Assets",
    href: "https://tripo.pxf.io/ZVOxWk",
    bestFor: "Turning a rough image or idea into a textured 3D game prop fast.",
    watchOutFor: "Always check exports in Blender — Solid view hides textures and STL files strip them completely.",
    verdict: "One of the quickest ways for a non-artist to block out props and hero objects without starting from a blank cube.",
    linkType: "affiliate",
    deal: "New-user deal: use code TRIPOSPARK via the link below for 60% off Pro or MAX plans (monthly or annual, valid until 1 March 2027).",
  },
  {
    name: "Meshy",
    category: "3D & Creative Assets",
    href: "https://meshy.sjv.io/X4bLBg",
    bestFor: "Fast textured 3D variations when comparing silhouettes side by side.",
    watchOutFor: "Clean up pivots and scale before dropping models into a real game engine scene.",
    verdict: "Handy companion to Tripo3D — worth testing the same prompt in both to see which mesh reads cleanest.",
    linkType: "affiliate",
    deal: "New-user deals via the link below: code XMASGIFT70 for 70% off your first month (valid through 31 Dec 2026), or NEWENJOY60 for 60% off your first month (ongoing, monthly Pro/Premium/Ultra).",
  },
  {
    name: "Blender",
    category: "3D & Creative Assets",
    href: "https://www.blender.org",
    bestFor: "Checking, scaling, fixing materials, and exporting clean GLB files.",
    watchOutFor: "The interface looks intimidating at first — stick to one workflow (import, preview, export) and ignore the rest.",
    verdict: "Free, rock-solid, and essential once you start moving AI-generated 3D assets into Godot or the web.",
    linkType: "direct",
  },
  {
    name: "Godot",
    category: "3D & Creative Assets",
    href: "https://godotengine.org",
    bestFor: "Building 2D and 3D games without heavy editor overhead or royalty traps.",
    watchOutFor: "Keep lighting and scene complexity modest early so your scenes run smoothly and never flicker.",
    verdict: "My favourite free engine for turning ideas into playable slices fast.",
    linkType: "direct",
  },
  {
    name: "ElevenLabs",
    category: "Audio, Voice & Video",
    href: "https://try.elevenlabs.io/aa9xtfukd63p",
    bestFor: "Natural-sounding voiceover and audio effects when you do not want to record a mic.",
    watchOutFor: "Keep an eye on monthly character usage so long drafts do not burn credits unexpectedly.",
    verdict: "Still the cleanest voice quality for quick prototypes, narration tests, and game sound experiments.",
    linkType: "affiliate",
  },
  {
    name: "OpusClip",
    category: "Audio, Voice & Video",
    href: "https://opus.pro/?via=jonathanfv",
    bestFor: "Turning your own longer videos into ready-to-post Shorts quickly, with optional AI visuals and auto-posting.",
    watchOutFor: "The dashboard has a lot of menus at first, and toggling AI extras bumps the credit cost fast (my 90-second clip cost 15 credits for 3 Shorts). Also keep the API tab closed when screen-sharing — the key shows in plain text.",
    verdict: "Impressed in real testing: fast, logical cuts, flexible editor controls, MCP/API support, and fair value (around £12.50 / €15 for 150 credits) for time-strapped creators.",
    linkType: "affiliate",
  },
  {
    name: "Suno",
    category: "Audio, Voice & Video",
    href: "https://suno.com",
    bestFor: "Testing song moods, background music ideas, and quick audio sketches in minutes.",
    watchOutFor: "Check commercial licensing terms on the exact plan you are on before publishing monetised work.",
    verdict: "Astonishingly fast for non-musicians who want to go from a feeling to a listenable track.",
    linkType: "direct",
  },
  {
    name: "Google Flow",
    category: "Audio, Voice & Video",
    href: "https://labs.google/flow",
    bestFor: "Short cinematic b-roll clips, concept shots, and creative visual tests.",
    watchOutFor: "Avoid using AI video where exact on-screen UI text needs to stay razor-sharp — record real screen captures for tutorials.",
    verdict: "Great value inside Google AI Ultra for creative visuals and rapid storyboarding.",
    linkType: "direct",
  },
  {
    name: "Google Gemini & Antigravity",
    category: "Everyday AI & Building Without Code",
    href: "https://gemini.google.com",
    bestFor: "Everyday planning, plain-English research, and directing agents across real files on your PC.",
    watchOutFor: "Always keep paid API keys off until you mean to use them — stick to included subscription limits first.",
    verdict: "My main everyday control room for research, writing, and managing projects without writing code by hand.",
    linkType: "direct",
  },
  {
    name: "Claude Code",
    category: "Everyday AI & Building Without Code",
    href: "https://claude.ai",
    bestFor: "Thoughtful editing, careful planning, and untangling messy projects step by step.",
    watchOutFor: "Be specific about what not to change so helpful refactors stay tightly scoped.",
    verdict: "Strong second opinion and builder — great at explaining trade-offs clearly to non-developers.",
    linkType: "direct",
  },
  {
    name: "OpenAI Codex",
    category: "Everyday AI & Building Without Code",
    href: "https://openai.com",
    bestFor: "Fast implementation checks, second-opinion reviews, and structured technical tasks.",
    watchOutFor: "Cross-check big claims against real output — run the file or look at the screen before trusting any summary.",
    verdict: "Useful teammate alongside Gemini and Claude when comparing approaches on tricky builds.",
    linkType: "direct",
  },
];
