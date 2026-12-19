export const site = {
  name: "Life with AI",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lifewithai.co.uk").replace(
    /\/$/,
    "",
  ),
  domains: ["lifewithai.co.uk", "lifewithai.uk"] as const,
  email: "hillymakes@gmail.com",
  youtube: "https://www.youtube.com/@LifewithAIUK",
  x: "https://x.com/LifewithAIUK",
  xHandle: "@LifewithAIUK",
  author: "Jonathan",
  description:
    "Free, plain-English lessons on using AI in everyday life, for people in the UK and Europe, and simple apps built to make ordinary jobs easier.",
} as const;

export const updated = "2026-12-19";
