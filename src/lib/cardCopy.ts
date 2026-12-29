// Site-owned card copy: one or two plain sentences per project, plus a short
// credit line. Lives here rather than in the project markdown because
// sync_from_vault.py rewrites that frontmatter on every sync.
//
// Shown on every ProjectCard and in the home map's hover panel. The longer
// `summary` in frontmatter still leads each project page.

export interface CardCopy {
  /** What it is, for someone who has never seen the project. */
  line: string;
  /** Who made it. Replaces the course code on the card. */
  credit: string;
  /** Overrides the year when the work ran over more than one. */
  years?: string;
}

export const CARD_COPY: Record<string, CardCopy> = {
  // Work
  "semantic-canvas": {
    line: "Type two words and a shoe library rearranges itself by meaning. My CMU thesis, tried out by five footwear professionals.",
    credit: "CMU thesis",
    years: "2025 to 2026",
  },
  "3t3d-vit-2d-to-3d": {
    line: "Turns three building sketches into a rough 3D model. I built the dataset, tracked the experiments and led the paper.",
    credit: "Team of 4",
  },
  "l43d-cad-mllm": {
    line: "Suggests how to finish a half-drawn CAD model. I built the autocomplete part and published the model.",
    credit: "Team project",
  },
  "job-search-copilot": {
    line: "Runs a job search from finding openings to filling in the application. Each one must pass 13 automatic checks and a separate AI review.",
    credit: "Solo project",
  },
  "skill-bridge-datavis": {
    line: "Shows which tech and design skills employers ask for and where they overlap, using 4,725 job postings from 2023.",
    credit: "Team of 2",
  },
  "design-the-ambience": {
    line: "Your hands and movement change the images projected around you, live.",
    credit: "Team of 4",
  },
  "spectral-facades": {
    line: "Move your head and hand to change a building facade projected on a paper cube.",
    credit: "Team of 4",
  },
  "travel-atlas": {
    line: "A map of 103 places in 10 countries, built from my own notes and photo locations.",
    credit: "Personal project",
  },
  "aurora-citadel-gen-game": {
    line: "A game set in a ruined Nordic city that is laid out differently every time you play.",
    credit: "Team project",
  },
  "a-game-of-deterioration": {
    line: "Heal a decaying world before it collapses. A game written in Python.",
    credit: "Solo project",
  },
  "live-ai-feedback-design-assistant": {
    line: "An AI reviewer that watches your screen while you design and asks questions out loud. I worked on its prompts and tools.",
    credit: "Contributor",
  },
  "fiber-based-pavilion": {
    line: "A hollow ceramic column, prototyped with a Spanish ceramics maker, and a simulated folding canopy. Published at IASS 2024.",
    credit: "Research at Rice",
  },
  "wire-bending": {
    line: "A headset shows where and how far to bend, so a person can shape steel wire accurately by hand.",
    credit: "Research at CMU",
  },
  "membrane-form-finding": {
    line: "A rooftop canopy for a student vegetable garden that also collects rainwater. The weight of the planters shapes the surface.",
    credit: "Research at Rice",
  },
  "generative-urbanism": {
    line: "Searches for the best new public uses for emptied house lots in a Ciudad Juárez neighborhood where over 60 percent of homes are vacant.",
    credit: "Rice University",
  },

  // Architecture
  "uranium-scape": {
    line: "Makes the radioactivity of abandoned uranium mines in south Texas visible through maps, landscape and buildings.",
    credit: "Rice University",
  },
  "salt-marsh-research-center": {
    line: "A research and exhibition building on Galveston Bay that keeps an acre of salt marsh and lets visitors watch the science happen.",
    credit: "Rice University",
  },
  "urban-streamline": {
    line: "A coastal research center in Buenos Aires, between Villa 31 and the rail terminal. Its landscape helps manage flooding.",
    credit: "Rice University",
  },
  "urban-mining": {
    line: "A proposal for Ciudad Juárez that turns the border's scrap steel trade into a place people can see and use.",
    credit: "Rice University",
  },
  "sound-scape": {
    line: "A care center in Paris for people with visual or hearing impairments. Sound studies shaped each room.",
    credit: "Rice University",
  },
  "spatial-bending": {
    line: "A hanging building designed from physical tests with bent strings, which became its roof, facade and structure.",
    credit: "Rice University",
  },
  deform: {
    line: "Stretched fabric and hanging weights, used to test how far one surface can bend before it stops reading as one form.",
    credit: "Rice University",
  },
  interlude: {
    line: "A loft where the bathroom, kitchen and storage form one block that divides the space.",
    credit: "Rice University",
  },
};

export function cardCopyFor(slug: string | undefined): CardCopy | undefined {
  return slug ? CARD_COPY[slug] : undefined;
}
