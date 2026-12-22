export type AppStatus = "in-the-works" | "released";

export type App = {
  slug: string;
  name: string;
  /** Shown under the name while the app has no final name. */
  nameNote?: string;
  platform: string;
  status: AppStatus;
  summary: string;
  /** Store or download link, once the app is out. */
  href?: string;
  /** Optional custom label for the primary link. */
  ctaLabel?: string;
  /** Optional secondary link (e.g. itch.io mirror / donate page). */
  secondaryHref?: string;
  secondaryLabel?: string;
};

export const statusLabel: Record<AppStatus, string> = {
  "in-the-works": "In the works",
  released: "Out now",
};

// Summaries are the launch-strip lines on hillmade.uk's front page
// (Brand/hillmade-uk/app/page.tsx), so the two sites say the same thing.
export const apps: App[] = [
  {
    // Strip line approved by Jonathan, 17 Oct 2026.
    slug: "aether",
    name: "Aether",
    platform: "Android",
    status: "released",
    summary:
      "Talk, and clean British English lands in whatever box you’re typing in.",
    href: "https://hillmade.uk/aether",
  },
  {
    // Strip line published at Jonathan's word, 17 Oct 2026.
    slug: "wandwork",
    name: "Wandwork",
    platform: "Android",
    status: "released",
    summary:
      "Say a spell, flick your phone, and the magic happens. For young witches and wizards, with a Parent Lock.",
    href: "https://hillmade.uk/wandwork",
  },
  {
    slug: "no-live",
    name: "No Live",
    platform: "Chrome, Edge, Brave and Firefox on a computer",
    status: "released",
    summary:
      "Stops every live stream on YouTube, live TV like BBC News included. Videos, clips and replays still play.",
    href: "https://hillmade.uk/no-live",
  },
  {
    slug: "mergeocalypse",
    name: "Mergeocalypse",
    platform: "Browser (phone, tablet and computer)",
    status: "released",
    summary:
      "Merge 30 tiny living creatures from Quarks to Multiverses, with no timers, no energy bars, and pocket marbles to collect. Built with AI without writing code — free to play in your browser.",
    href: "https://games.hillmade.uk/games/mergeocalypse/",
    ctaLabel: "Play Mergeocalypse",
  },
  {
    slug: "cribbage-ultra",
    name: "Cribbage Ultra",
    platform: "Browser (phone, tablet and computer)",
    status: "released",
    summary:
      "A calm, fair, ad-free wooden pub-table cribbage game made for one-handed phone play — with plain-English discard hints, step-by-step scoring highlights, and a post-match coach. Built with AI in one afternoon, works offline, 78 KB.",
    href: "https://games.hillmade.uk/games/cribbage-ultra/",
    ctaLabel: "Play Cribbage Ultra",
  },
];
