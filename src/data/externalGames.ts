export type ExternalGame = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  seoOverview: string;
  howToPlay: string;
  strategyGuide: string;
  playerTips: string[];
  category: string;
  thumbnail: string;
  iframeUrl: string;
  accent: string;
  accentClass: string;
};

export const mainGame = {
  slug: "age-of-heroes",
  title: "Age of Heroes",
  shortTitle: "Age of Heroes",
  description:
    "Play Age of Heroes on X Clash. Build a hero army, defend towers, upgrade your line, and push through quick Playgama strategy battles.",
  seoOverview:
    "Age of Heroes is the Playgama export selected for X Clash because it matches the old reference identity: hero teams, upgrade pressure, lane defense, and decisive battle planning. It keeps the site focused on a strategic clash loop while using a valid Playgama source.",
  howToPlay:
    "Open the game, follow the first battle prompts, and build your hero army before the enemy wave reaches your defenses. Spend upgrades carefully, keep your strongest units active, and watch how each lane changes as the round advances.",
  strategyGuide:
    "Do not spend every upgrade as soon as it appears. Check which lane is under pressure, reinforce the weak side first, and keep enough strength for the next wave. Better X Clash runs come from balanced upgrades, not from stacking one unit while the rest of the line falls behind.",
  playerTips: [
    "Upgrade the lane that is taking the most pressure.",
    "Watch the first wave before spending every resource.",
    "Keep hero strength balanced across the army.",
    "Replay early battles to learn the upgrade rhythm.",
  ],
  category: "Strategy",
  thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-120687/preview/31dd7f6cd460c0c1a75cb11ee9f89ad77ac1ac4231842102623f42b219010c33?width=448",
  iframeUrl: "https://age-of-heroes-6214-1.games.playgama.com/cmnec3zd801xriw0hyo8woefe/index.html?platform_id=playgama",
  accent: "#e94b35",
  accentClass: "accent-coral",
} satisfies ExternalGame;

export const externalGames = [
  {
    slug: "king-rugni-tower-defense",
    title: "King Rugni Tower Defense",
    shortTitle: "King Rugni",
    category: "Tower defense",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-123006/preview/61bacf201eeb3ea3a857cf1b8d892b2653bb059fd960f9ded6547d523a2a3bbf?width=448",
    iframeUrl: "https://king-rugni-tower-defense-f721-1.games.playgama.com/cmpeux1id007slr0hf9m4i1o9/index.html?platform_id=playgama",
    description: "Defend territory, place the right upgrades, and handle waves in a classic Playgama tower defense game.",
    seoOverview: "King Rugni Tower Defense fits X Clash because it keeps the same defend-and-counter structure. Instead of only building a hero army, players manage a battlefield, read wave pressure, and make upgrade choices before the next attack lands.",
    howToPlay: "Start the stage, watch where attackers enter, and place or upgrade defenses on the most important routes. Adjust after each wave instead of spending everything on the first open slot.",
    strategyGuide: "Build around choke points first. Upgrade a reliable defense before scattering weak choices across the map, then rebalance if one lane starts leaking pressure.",
    playerTips: ["Control choke points early.", "Upgrade before the next hard wave.", "Do not ignore side routes.", "Replay stages to test better placement."],
    accent: "#e94b35",
    accentClass: "accent-coral",
  },
  {
    slug: "age-of-tanks-warriors-td-war",
    title: "Age of Tanks Warriors: TD War",
    shortTitle: "Age of Tanks",
    category: "Strategy",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-106324/preview/b7704fb13b0d91ef29349ef5ebceb5b7d5d615fda349ebd510d6f9fa2329463b?width=448",
    iframeUrl: "https://age-of-tanks-warriors-td-war.games.playgama.com/cmckvr6w3000tj50hfs0e5u4t/index.html?platform_id=playgama",
    description: "Lead a tank army through timed defense battles and upgrade choices in a Playgama strategy game.",
    seoOverview: "Age of Tanks Warriors: TD War is a strong X Clash companion because it turns army growth and lane defense into a faster vehicle-based strategy loop. Players still read pressure, upgrade wisely, and protect the base.",
    howToPlay: "Deploy units, watch the wave path, and strengthen your tank force as battles progress. Spend upgrades where they change the next fight, not only where they look strongest.",
    strategyGuide: "Treat each wave as information. If one route breaks through, reinforce that route first. If your line holds, invest in long-term upgrades before the next difficulty spike.",
    playerTips: ["Track which side breaks first.", "Upgrade damage and durability together.", "Use early waves to learn timing.", "Avoid overbuilding one route."],
    accent: "#0891b2",
    accentClass: "accent-blue",
  },
  {
    slug: "aod--art-of-defense",
    title: "AOD - Art Of Defense",
    shortTitle: "AOD",
    category: "Defense",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-99617/preview/a4911d36c20566b9ef7a8540d9ddcf1240075a42605c5a75e047fb21b0d052e9?width=448",
    iframeUrl: "https://aod--art-of-defense.games.playgama.com/cmokrmr8501c7le0huuyxaher/index.html?platform_id=playgama",
    description: "Plan defenses, survive waves, and refine your upgrade path in a tactical Playgama defense game.",
    seoOverview: "AOD - Art Of Defense gives X Clash players a deeper defensive strategy route. It shares the same appeal of preparing before pressure hits, then adapting when the battlefield changes.",
    howToPlay: "Read the route, place defenses, and upgrade the tools that slow or stop the most dangerous wave. The best starts come from balancing coverage and power.",
    strategyGuide: "Do not chase every new upgrade. Identify the main threat, build a stable defensive core, then add specialized tools only when the basic line can hold.",
    playerTips: ["Build coverage before power spikes.", "Upgrade the most active defense first.", "Watch wave composition.", "Keep the base protected from late leaks."],
    accent: "#64748b",
    accentClass: "accent-blue",
  },
  {
    slug: "chicken-merge",
    title: "Chicken Merge",
    shortTitle: "Chicken Merge",
    category: "Merge defense",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-115326/preview/a90c6f74dfc4f892bb49ad963fc00e88c17933d6cfdd7df057beeff29284835a?width=448",
    iframeUrl: "https://chicken-merge.games.playgama.com/cmmoi8tru00xnlh0hbxsx3yms/index.html?platform_id=playgama",
    description: "Merge matching defenders, protect the base, and build stronger units in a lighter Playgama strategy game.",
    seoOverview: "Chicken Merge works as a related X Clash game because it keeps upgrade decisions visible and quick. Instead of a heavier army battle, it focuses on merging units into stronger defenders before the next push.",
    howToPlay: "Drag matching units together to create stronger ones, then place your best defenders where pressure is highest. Keep merging during pauses so the next wave meets a stronger line.",
    strategyGuide: "Merge for meaningful strength, not just a cleaner board. Keep enough units active while building stronger pieces, and avoid leaving the front line empty during a wave.",
    playerTips: ["Merge duplicates quickly.", "Keep defenders on active lanes.", "Do not clear the board during pressure.", "Use quiet moments for upgrades."],
    accent: "#f59e0b",
    accentClass: "accent-gold",
  },
  {
    slug: "hero-defense-king",
    title: "Hero Defense King",
    shortTitle: "Hero Defense",
    category: "Hero defense",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-118083/preview/99fc3bc953ff7bf840af14a06d73b3eb831497871eff22c4c290c1530eba2c78?width=448",
    iframeUrl: "https://hero-defense-king.games.playgama.com/cmmsutx0302brlh0hqhk6cmzk/index.html?platform_id=playgama",
    description: "Command a hero, defend your tower, and time upgrades through steady Playgama battle waves.",
    seoOverview: "Hero Defense King is close to the X Clash identity because it centers the hero as the key defensive piece. Players still make timing decisions, defend a structure, and improve through repeated waves.",
    howToPlay: "Use the hero to stop incoming threats, spend upgrades between waves, and keep the tower safe. Watch cooldowns and do not waste strong moves on weak pressure.",
    strategyGuide: "Save strong abilities for high-pressure moments. Basic attacks and small upgrades can handle early threats, while the best skills should solve the dangerous parts of the fight.",
    playerTips: ["Protect the tower first.", "Time hero skills carefully.", "Upgrade after reading wave pressure.", "Avoid wasting strong moves early."],
    accent: "#7c3aed",
    accentClass: "accent-violet",
  },
  {
    slug: "epic-empire-tower-defense",
    title: "Epic Empire: Tower Defense",
    shortTitle: "Epic Empire",
    category: "Empire defense",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-121001/preview/096aab2f556cbda6be705e42525cc92035862bd575a195dd3023825bae540ba8?width=448",
    iframeUrl: "https://epic-empire-tower-defense-17f1-1.games.playgama.com/cmnq0ry8000xkia0h4xjzw4ll/index.html?platform_id=playgama",
    description: "Control multiple heroes, build defensive support, and stop wave pressure in a Playgama empire strategy game.",
    seoOverview: "Epic Empire: Tower Defense expands the X Clash theme with multiple heroes and layered defenses. It is useful for players who enjoy managing more than one front at a time.",
    howToPlay: "Place heroes and defenses where they can cover the most pressure. Upgrade the setup between waves and shift attention when a route becomes weak.",
    strategyGuide: "Use each hero for a clear role. Spread control too thin and every lane becomes fragile; overfocus one hero and the rest of the map falls behind.",
    playerTips: ["Assign roles to each hero.", "Upgrade the weakest side.", "Use towers to support heroes.", "Read the next wave before spending."],
    accent: "#22c55e",
    accentClass: "accent-green",
  },
  {
    slug: "kingdom-defender-tower-defense",
    title: "Kingdom Defender - Tower Defense",
    shortTitle: "Kingdom Defender",
    category: "Tower defense",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-99706/preview/9404319a74eff04a96032a437f84af92b077e0de05d82ed41fbfd22d369c3a5f?width=448",
    iframeUrl: "https://kingdom-defender--tower-defense.games.playgama.com/cmb9cnkol001fqa0h3copy8ox/index.html?platform_id=playgama",
    description: "Defend your kingdom through map-based strategy, tower placement, and timely upgrades on Playgama.",
    seoOverview: "Kingdom Defender - Tower Defense is a natural X Clash related game because it focuses on protecting key routes with smart placement. It keeps the strategy readable and the goals clear.",
    howToPlay: "Place towers along the enemy route, upgrade the most useful positions, and keep enough coverage for later waves. Watch which enemies survive longest and adapt.",
    strategyGuide: "Prioritize positions that hit multiple parts of the path. A good central defense often does more than several weak edge placements.",
    playerTips: ["Use central coverage.", "Upgrade proven tower spots.", "Watch for fast leaks.", "Balance early defense with late strength."],
    accent: "#0f766e",
    accentClass: "accent-green",
  },
  {
    slug: "game-of-warrior",
    title: "Game of Warrior",
    shortTitle: "Game of Warrior",
    category: "Strategy TD",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-121352/preview/e11f4825ffa92b51dfab7c425839d5bf07d763fee574bda13ceb3d0a5580a724?width=448",
    iframeUrl: "https://game-of-warrior.games.playgama.com/cmo076nn204ido30gclke12dz/index.html?platform_id=playgama",
    description: "Upgrade defenses, manage a battle line, and push through tactical Playgama strategy stages.",
    seoOverview: "Game of Warrior gives X Clash visitors another army-defense loop with clean browser access. It rewards preparation, upgrades, and smart response when the line is under pressure.",
    howToPlay: "Build your defensive line, upgrade key units, and respond when the enemy push changes direction. Keep the base safe while improving your long-term strength.",
    strategyGuide: "A stable defense wins more often than an uneven one. Upgrade your best control points, then add support where pressure keeps breaking through.",
    playerTips: ["Keep the base protected.", "Upgrade control points first.", "React to lane pressure.", "Replay stages to test builds."],
    accent: "#ec4899",
    accentClass: "accent-red",
  },
] satisfies ExternalGame[];

export const getExternalGameBySlug = (slug: string) => externalGames.find((game) => game.slug === slug);
