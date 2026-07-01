import { siteConfig } from "@/data/siteConfig";

export type ContentSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  seoTitle?: string;
  keywords?: string[];
  schemaType?: "AboutPage" | "Article" | "Blog" | "ContactPage" | "FAQPage" | "HowTo" | "PrivacyPolicy" | "TermsOfService" | "WebPage";
  eyebrow?: string;
  updated?: string;
  intro: string;
  sections: ContentSection[];
};

const contact = siteConfig.contactEmail;
const updated = "June 30, 2026";

export const pageContent = {
  about: {
    title: "About X Clash",
    seoTitle: "About X Clash - Free Strategy Browser Game",
    description: "Learn about X Clash, the Playgama-powered strategy site built for quick hero army battles.",
    keywords: ["about X Clash", "strategy browser game", "Playgama game"],
    schemaType: "AboutPage",
    intro: "A focused place to play hero army strategy and related Playgama defense games.",
    sections: [
      { heading: "What X Clash Is", body: "X Clash is a standalone Astro website built around a Playgama strategy game. The playable game loads directly in the browser, with no site account and no app download." },
      { heading: "Why Age of Heroes Was Selected", body: "The old reference identified X-Clash as a hero battle strategy game but used a non-Playgama iframe. For this Astro version, Age of Heroes was selected as the closest Playgama export match because it preserves army building, upgrades, and defensive clashes." },
      { heading: "What Else Is Here", body: "The site includes related Playgama strategy games, short guides, legal pages, a sitemap, and support content so players can explore similar no-download games without losing the X Clash context." },
    ],
  },
  accessibility: {
    title: "Accessibility Statement",
    seoTitle: "Accessibility Statement | X Clash",
    description: "Read X Clash accessibility notes for the website, iframe game, and related Playgama game pages.",
    keywords: ["X Clash accessibility", "accessible browser game"],
    updated,
    intro: "We aim to keep X Clash readable, navigable, and clear on desktop and mobile.",
    sections: [
      { heading: "Website Accessibility", items: ["Responsive layouts for phone, tablet, and desktop screens.", "Semantic navigation, headings, and labels where the Astro site controls markup.", "Readable contrast and visible focus behavior for core links and controls."] },
      { heading: "Game Iframe Limitations", body: "The playable game is embedded from Playgama. Some controls, text, or accessibility behavior inside the iframe are controlled by the game provider rather than this Astro site." },
      { heading: "Feedback", body: `If you encounter an accessibility barrier, contact us at ${contact}.` },
    ],
  },
  blog: {
    title: "Blog",
    seoTitle: "X Clash Blog - Strategy Game Guides",
    description: "Read X Clash guides about hero army strategy, tower defense decisions, and Playgama recommendations.",
    keywords: ["X Clash blog", "strategy guides", "tower defense games"],
    schemaType: "Blog",
    intro: "Short guides for better upgrades, defense planning, and browser strategy sessions.",
    sections: [{ heading: "Latest Guides", body: "Use the blog for practical X Clash tips, related Playgama recommendations, and quick strategy notes." }],
  },
  contact: {
    title: "Contact Us",
    seoTitle: "Contact X Clash Support",
    description: "Contact X Clash for support, feedback, Playgama iframe issues, or policy questions.",
    keywords: ["contact X Clash", "X Clash support"],
    schemaType: "ContactPage",
    intro: "Send feedback, bug reports, or policy questions.",
    sections: [
      { heading: "Contact Details", items: [`Email: ${contact}`, "Response time: usually within 48 hours.", "Include your device, browser, and the page where the issue happened."] },
      { heading: "Iframe Issues", body: "If the Playgama game does not load, include whether the issue happens on the home iframe, the play page, or a related game page." },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    seoTitle: "X Clash Cookie Policy",
    description: "Learn how X Clash uses cookies, local storage, Google Tag Manager, and embedded Playgama content.",
    keywords: ["X Clash cookies", "cookie policy"],
    updated,
    intro: "This policy explains cookies and similar browser storage used around X Clash.",
    sections: [
      { heading: "Essential Storage", body: "The site may use basic browser storage for interface behavior and embedded game functionality." },
      { heading: "Analytics and Tags", body: "X Clash uses Google Tag Manager when configured for measurement and operational tags." },
      { heading: "Third-Party Content", body: "The playable game and related games are embedded from Playgama. Playgama may use its own cookies or storage inside the iframe." },
      { heading: "Managing Cookies", body: "You can block or clear cookies through your browser settings. Blocking third-party cookies may affect embedded game behavior." },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    seoTitle: "X Clash Disclaimer",
    description: "Read the X Clash disclaimer for browser gameplay, embedded Playgama content, and external links.",
    keywords: ["X Clash disclaimer"],
    updated,
    intro: "X Clash is provided for free browser entertainment.",
    sections: [
      { heading: "Game Availability", body: "The main game and related game iframes are provided by Playgama. Availability, loading behavior, and game updates may change outside this site's control." },
      { heading: "External Links", body: "Links to Playgama and other external resources are provided for context. We do not control third-party pages." },
      { heading: "No Professional Advice", body: "Any guide content is for general entertainment and informational purposes only." },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    seoTitle: "X Clash FAQ - Gameplay, Playgama, and Support",
    description: "Frequently asked questions about X Clash, Age of Heroes, Playgama iframes, and browser support.",
    keywords: ["X Clash FAQ", "Age of Heroes FAQ"],
    schemaType: "FAQPage",
    intro: "Quick answers before you play.",
    sections: [
      { heading: "Is X Clash free?", body: "Yes. X Clash is free to play in the browser with no site account required." },
      { heading: "What game does X Clash use?", body: "The main playable game is Age of Heroes from Playgama, selected as the closest Playgama-source match for the X Clash strategy identity." },
      { heading: "Does X Clash work on mobile?", body: "Yes. The site is responsive, and the embedded Playgama game is intended for modern desktop and mobile browsers." },
      { heading: "Why are related games strategy games?", body: "Related games were selected from Playgama strategy, tower defense, hero defense, and army-defense results because they share the same upgrade and battle-planning theme." },
      { heading: "Do I need to download anything?", body: "No. The site and iframe games run directly in the browser." },
    ],
  },
  "how-to-play": {
    title: "How To Play",
    seoTitle: "How to Play X Clash - Age of Heroes Guide",
    description: "Learn how to play X Clash, build a hero army, use upgrades, and handle defense pressure in the browser.",
    keywords: ["how to play X Clash", "Age of Heroes guide", "hero army tips"],
    schemaType: "HowTo",
    intro: "Learn the basic loop: read the wave, upgrade with purpose, and keep the army balanced.",
    sections: [
      { heading: "Start the Game", body: "Open the Play page or use the iframe on the home page. The game loads from Playgama through /game/index.html." },
      { heading: "Read the First Wave", body: "Watch where pressure forms before spending every upgrade. The first wave helps you understand which lane or unit needs support." },
      { heading: "Upgrade With Purpose", body: "Spend resources to solve the current problem. If one side is weak, reinforce it first. If the line is stable, invest in long-term strength." },
      { heading: "Keep Strength Balanced", body: "Avoid building one powerful unit while the rest of the army falls behind. A balanced line survives more reliably." },
      { heading: "Improve Over Short Sessions", items: ["Learn one upgrade rhythm at a time.", "Watch how pressure moves before reacting.", "Use small corrections instead of panic spending.", "Replay early battles to understand timing."] },
    ],
  },
  parents: {
    title: "Parents & Safety Guide",
    seoTitle: "X Clash Parents and Safety Guide",
    description: "A parent-focused guide to X Clash, Playgama embeds, family browser play, and safe screen-time habits.",
    keywords: ["X Clash parents", "safe browser game", "family strategy game"],
    intro: "What parents should know about the site and embedded gameplay.",
    sections: [
      { heading: "No Account Needed", body: "X Clash does not require a site account to play. The main game opens in an embedded Playgama iframe." },
      { heading: "Embedded Content", body: "The game itself is hosted by Playgama, so parents should review the game experience directly if they have content or advertising concerns." },
      { heading: "Healthy Play Tips", items: ["Set short session limits before play starts.", "Play together the first time on a new device.", "Use browser or device parental controls when appropriate.", "Contact us if a page on X Clash looks broken or confusing."] },
    ],
  },
  strategy: {
    title: "Strategy Guide",
    seoTitle: "X Clash Strategy Guide - Hero Army Tips",
    description: "Practical X Clash strategies for upgrades, army balance, lane pressure, and short browser sessions.",
    keywords: ["X Clash strategy", "hero army tips", "Age of Heroes strategy"],
    schemaType: "Article",
    intro: "Better X Clash rounds come from reading pressure before you spend upgrades.",
    sections: [
      { heading: "Read the Battlefield", body: "Before upgrading, notice which lane is under pressure and which units are actually holding. This turns upgrades into answers instead of guesses." },
      { heading: "Do Not Overcommit", body: "One strong unit can help, but an uneven army can fail quickly. Upgrade the weakest side before overloading the strongest one." },
      { heading: "Use Wave Patterns", body: "Each wave tells you what the next investment should solve. If enemies break through late, plan for durability. If they overwhelm early, improve early damage." },
      { heading: "Practice Short Loops", body: "Replay short sessions with one goal: cleaner upgrades, better lane reading, or more balanced army growth." },
    ],
  },
  "difficulty-guide": {
    title: "Difficulty Guide",
    seoTitle: "X Clash Difficulty Guide",
    description: "Understand what makes X Clash rounds easier or harder, from wave pressure to upgrade timing.",
    keywords: ["X Clash difficulty", "strategy game difficulty"],
    schemaType: "Article",
    intro: "Difficulty changes with wave pressure, army balance, and how quickly you choose upgrades.",
    sections: [
      { heading: "Easier Rounds", body: "Rounds feel easier when early waves are predictable, upgrades arrive on time, and each lane has enough strength to hold." },
      { heading: "Harder Rounds", body: "The challenge rises when pressure shifts quickly, upgrades are delayed, or one lane falls behind the rest of the army." },
      { heading: "How to Improve", items: ["Learn one upgrade path.", "Watch the first wave before spending.", "Balance army strength across lanes.", "Stop after mistakes and identify what changed."] },
    ],
  },
  "game-mechanics": {
    title: "Game Mechanics",
    seoTitle: "X Clash Mechanics - Build, Defend, Upgrade",
    description: "Learn the core mechanics behind X Clash and Age of Heroes browser strategy gameplay.",
    keywords: ["X Clash mechanics", "Age of Heroes mechanics"],
    schemaType: "Article",
    intro: "X Clash is built around readable defense pressure and quick upgrade decisions.",
    sections: [
      { heading: "Observation", body: "Every round starts with understanding where pressure forms, which units are holding, and what upgrade will change the next fight." },
      { heading: "Army Growth", body: "A stronger army comes from steady upgrades and good timing. Spending too early can leave later pressure unanswered." },
      { heading: "Defense Pressure", body: "Defense games reward keeping the whole line stable. Watch weak lanes and reinforce them before they collapse." },
      { heading: "Browser Iframe", body: "The Playgama iframe is embedded at /game/index.html and used by the home and play pages." },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    seoTitle: "X Clash Privacy Policy",
    description: "Read the X Clash Privacy Policy covering contact messages, browser data, GTM, and embedded Playgama content.",
    keywords: ["X Clash privacy policy", "data protection"],
    schemaType: "PrivacyPolicy",
    updated,
    intro: "We keep the site simple and avoid account-based data collection.",
    sections: [
      { heading: "Information You Provide", body: "If you contact us, you may provide your email address and message content." },
      { heading: "Automatically Collected Information", body: "Basic technical data may be processed by hosting, browser, analytics, or embedded third-party services." },
      { heading: "Google Tag Manager", body: "The configured GTM container may load measurement or operational tags." },
      { heading: "Playgama Iframes", body: "The playable game and related games are loaded from Playgama. Playgama may process data according to its own policies." },
      { heading: "Privacy Questions", body: `Contact ${contact} with privacy questions.` },
    ],
  },
  terms: {
    title: "Terms of Service",
    seoTitle: "X Clash Terms of Service",
    description: "Read the X Clash Terms of Service for using the site, embedded Playgama game, and related game pages.",
    keywords: ["X Clash terms", "terms of service"],
    schemaType: "TermsOfService",
    updated,
    intro: "By using X Clash, you agree to these terms.",
    sections: [
      { heading: "Use of the Site", body: "X Clash provides free browser access to a Playgama game and related game pages for personal entertainment." },
      { heading: "Embedded Game Content", body: "The games are hosted by Playgama. We do not claim ownership of Playgama game content." },
      { heading: "Acceptable Use", items: ["Do not attack, scrape, or disrupt the site.", "Do not use the site for unlawful purposes.", "Do not attempt to bypass embedded game protections."] },
      { heading: "Changes", body: "We may update site content, links, routes, or these terms when needed." },
    ],
  },
} satisfies Record<string, ContentPage>;

export type PageKey = keyof typeof pageContent;
