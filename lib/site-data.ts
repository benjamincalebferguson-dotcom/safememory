export type NavItem = {
  href: string;
  label: string;
};

export type HeroLink = {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "ghost";
};

export type ScoreCategory = {
  slug: string;
  title: string;
  weight: number;
  summary: string;
  strongSignal: string;
  weakSignal: string;
};

export type StandardCategory = {
  slug: string;
  title: string;
  meaning: string;
  whyItMatters: string;
  good: string[];
  bad: string[];
};

export type Principle = {
  title: string;
  summary: string;
};

export type ReviewEntry = {
  slug: string;
  name: string;
  reviewedOn: string;
  image: {
    src: string;
    alt: string;
  };
  summary: string;
  ratingBand: string;
  score: number;
  status: "Published" | "In Review";
  focus: string;
  scores: Array<{
    category: string;
    value: number;
  }>;
  strengths: string[];
  concerns: string[];
  questions: string[];
  basis: string[];
};

export type JournalEntry = {
  slug: string;
  title: string;
  publishedOn: string;
  image: {
    src: string;
    alt: string;
  };
  readingTime: string;
  summary: string;
  kicker: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
};

export const siteName = "Safe Memory";

export const navigation: NavItem[] = [
  { href: "/standard", label: "Standard" },
  { href: "/principles", label: "Principles" },
  { href: "/framework", label: "Framework" },
  { href: "/reviews", label: "Reviews" },
  { href: "/certification", label: "Certification" },
  { href: "/families", label: "For Families" },
  { href: "/builders", label: "For Builders" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
];

export const footerLinks: NavItem[] = [
  ...navigation,
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
];

export const homeHeroLinks: HeroLink[] = [
  { href: "/standard", label: "Explore the Standard", variant: "primary" },
  { href: "/framework", label: "View the Scoring Framework", variant: "secondary" },
  { href: "/reviews", label: "See Reviewed Platforms", variant: "ghost" },
];

export const whyItMatters = [
  {
    title: "Who owns the uploaded memories?",
    body: "Many memorial products ask families to hand over photographs, stories, and recordings without making ownership boundaries easy to understand.",
  },
  {
    title: "What happens if a subscription ends?",
    body: "A trustworthy memorial system should not leave families guessing whether the archive disappears, becomes read-only, or remains accessible.",
  },
  {
    title: "Can families export what they created?",
    body: "Portability matters because memorial archives should be recoverable, not trapped inside a single provider's commercial model.",
  },
  {
    title: "How much remains under platform control?",
    body: "Contribution flows, permission settings, and storage practices should be visible enough that families can make informed decisions.",
  },
];

export const measurementCategories = [
  "Ownership",
  "Exportability",
  "Privacy clarity",
  "Contribution portability",
  "Post-subscription access",
  "Lock-in risk",
  "Permission transparency",
];

export const principles: Principle[] = [
  {
    title: "Family Ownership",
    summary:
      "Families should not feel that their memories belong to a platform simply because the platform stores them.",
  },
  {
    title: "Review Before Inclusion",
    summary:
      "Memorial contributions should be intentionally approved rather than silently folded into a permanent archive.",
  },
  {
    title: "Clear Permission Boundaries",
    summary:
      "Access settings should be visible, understandable, and specific enough that families know who can contribute or view.",
  },
  {
    title: "Portable Memory",
    summary:
      "A family should be able to retain and recover the materials they created without specialist help.",
  },
  {
    title: "Low Lock-In Dependence",
    summary:
      "Memorial continuity should not rely on fear of leaving or uncertainty about what becomes inaccessible later.",
  },
  {
    title: "Dignified Use",
    summary:
      "Memorial systems should be designed for remembrance and stewardship rather than extraction, growth mechanics, or opaque reuse.",
  },
  {
    title: "Continuity Matters",
    summary:
      "Long-term access, continuity planning, and archive resilience deserve explicit design attention in memorial products.",
  },
];

export const standardCategories: StandardCategory[] = [
  {
    slug: "ownership",
    title: "Ownership",
    meaning: "Ownership asks whether a platform clearly recognises that memorial media, stories, and family contributions remain the family's materials.",
    whyItMatters:
      "When ownership is blurry, families cannot judge whether they are building an archive for themselves or feeding one for the provider.",
    good: [
      "Terms that clearly state families retain ownership of uploaded material.",
      "No vague language implying broad provider claims over memorial content.",
      "Plain explanations of what the platform may store, process, or display.",
    ],
    bad: [
      "Broad rights language that reads like default platform control.",
      "Policies that make families guess whether they still own what they uploaded.",
      "No distinction between hosting access and ownership rights.",
    ],
  },
  {
    slug: "portability",
    title: "Portability",
    meaning: "Portability measures whether families can recover their archive in a usable form if they want or need to leave.",
    whyItMatters:
      "A memorial archive is not ordinary account data. The family should be able to take it with them without friction or uncertainty.",
    good: [
      "Download paths for photos, videos, text, and metadata.",
      "Clear explanation of what exports include and how long they take.",
      "Recoverable archive structure rather than partial, fragmented exports.",
    ],
    bad: [
      "No export path or one that excludes important family contributions.",
      "Download rights that disappear once billing changes.",
      "Exports described vaguely without enough detail to trust them.",
    ],
  },
  {
    slug: "transparency",
    title: "Transparency",
    meaning: "Transparency asks whether the platform explains its storage model, access conditions, and product boundaries in language a family can follow.",
    whyItMatters:
      "Families should not need to reverse-engineer a memorial service to understand what will happen to their memories later.",
    good: [
      "Plain-language policies and product explanations.",
      "Visible information about access, payment effects, and archive treatment.",
      "Transparent answers to common long-term trust questions.",
    ],
    bad: [
      "Important information buried in legal boilerplate.",
      "Critical archive conditions omitted from product pages.",
      "Policies that answer formal legal questions while avoiding practical ones.",
    ],
  },
  {
    slug: "contribution-control",
    title: "Contribution Control",
    meaning: "Contribution control covers how submissions from friends or relatives are invited, reviewed, approved, and later recoverable.",
    whyItMatters:
      "Shared memorials often involve multiple contributors, and the boundary between contribution and archive inclusion should be deliberate.",
    good: [
      "Review-first flows before content becomes part of the memorial.",
      "Clear distinctions between invited contribution and archival inclusion.",
      "Recoverable contribution records where appropriate.",
    ],
    bad: [
      "Automatic inclusion of submissions without clear approval steps.",
      "No visibility into who added what or when.",
      "Contribution content that cannot be recovered later.",
    ],
  },
  {
    slug: "access-continuity",
    title: "Access Continuity",
    meaning: "Access continuity measures whether a memorial remains meaningfully reachable over time, including after billing changes or account transitions.",
    whyItMatters:
      "Memorial systems should be designed with continuity in mind because they often outlast ordinary software relationships.",
    good: [
      "Clear post-subscription access rules.",
      "Continuity pathways that avoid abrupt archive loss.",
      "Practical information on who can maintain or inherit access.",
    ],
    bad: [
      "Hard service cliffs that leave the archive uncertain.",
      "No explanation of what families retain if a plan changes.",
      "Continuity dependent on opaque provider discretion.",
    ],
  },
  {
    slug: "privacy-permission",
    title: "Privacy and Permission Clarity",
    meaning: "This category evaluates whether the platform handles access, privacy, and contribution permissions in understandable ways.",
    whyItMatters:
      "Grief and remembrance involve sensitive materials. Access should be chosen, not guessed at.",
    good: [
      "Clear privacy states and access roles.",
      "Understandable invitations and permission boundaries.",
      "Visible distinctions between public, private, and shared memorial spaces.",
    ],
    bad: [
      "Confusing defaults or ambiguous sharing rules.",
      "Permission states that only make sense to technical users.",
      "Policies that speak abstractly about privacy without operational clarity.",
    ],
  },
  {
    slug: "dignified-use",
    title: "Dignified Memorial Use",
    meaning: "Dignified use asks whether the platform's architecture and incentives respect remembrance rather than treating memorial activity as extractive product engagement.",
    whyItMatters:
      "Memorial archives deserve design choices that reflect care, restraint, and context.",
    good: [
      "Product choices that prioritise stewardship over coercion.",
      "Communication that feels calm, explicit, and non-extractive.",
      "Features shaped around remembrance and family control.",
    ],
    bad: [
      "Manipulative engagement mechanics in grief-adjacent contexts.",
      "Pressure tactics that turn continuity concerns into lock-in leverage.",
      "Product copy that treats memorial data as a generic growth asset.",
    ],
  },
];

export const scoreCategories: ScoreCategory[] = [
  {
    slug: "uploaded-media",
    title: "Ownership of uploaded media",
    weight: 20,
    summary: "Whether the platform clearly affirms that uploaded photographs, video, text, and memorial materials remain the family's.",
    strongSignal: "Ownership language is explicit, plain, and consistent across the product and its policies.",
    weakSignal: "Rights are broad, ambiguous, or hard to reconcile with the product's family-facing promise.",
  },
  {
    slug: "exit-rights",
    title: "Exportability and exit rights",
    weight: 20,
    summary: "Whether families can recover their archive in a complete and practical way if they leave.",
    strongSignal: "Exports are visible, comprehensive, and explained without ambiguity.",
    weakSignal: "Recovery is partial, difficult, or unclear until after a problem appears.",
  },
  {
    slug: "storage-model",
    title: "Transparency of storage model",
    weight: 15,
    summary: "Whether the site explains where memorial data lives and how ongoing access is maintained.",
    strongSignal: "The storage and access model is explained in plain language, not implied.",
    weakSignal: "Families must infer long-term behavior from fragments or legal boilerplate.",
  },
  {
    slug: "contribution-portability",
    title: "Contribution portability",
    weight: 10,
    summary: "Whether invited family contributions can be reviewed, preserved, and recovered appropriately.",
    strongSignal: "Contribution flows are deliberate and contributions are not silently absorbed.",
    weakSignal: "Contributions are hard to track, approve, or retrieve later.",
  },
  {
    slug: "permission-clarity",
    title: "Privacy and permission clarity",
    weight: 15,
    summary: "Whether privacy states and contribution permissions are understandable to ordinary users.",
    strongSignal: "Families can tell who sees what and who can act within the memorial.",
    weakSignal: "Permission settings are abstract, hidden, or easy to misread.",
  },
  {
    slug: "post-subscription",
    title: "Post-subscription access rights",
    weight: 10,
    summary: "What remains accessible if payment stops or a plan changes.",
    strongSignal: "The product clearly explains continuity and avoids abrupt trust cliffs.",
    weakSignal: "Archive access becomes uncertain once billing changes.",
  },
  {
    slug: "archive-recovery",
    title: "Ease of archive recovery and download",
    weight: 10,
    summary: "How practical the archive recovery process actually feels in use, not just in policy.",
    strongSignal: "Recovery pathways are visible, simple, and aligned with family expectations.",
    weakSignal: "Recovery is treated as an edge case or hidden behind support dependency.",
  },
];

export const reviewEntries: ReviewEntry[] = [
  {
    slug: "memorial-agent",
    name: "Memorial Agent",
    reviewedOn: "2026-04-05",
    image: {
      src: "/images/dbc31ff8-5ab6-4e28-9ac5-1acaeb891526.jpg",
      alt: "Printed family photographs on a table with a lock interface hovering above them",
    },
    summary:
      "Memorial Agent is designed around the Safe Memory lens and performs strongly on family ownership, review-first contribution handling, and clarity around archive intent. The product still benefits from continuing to document its long-term continuity pathways in public detail as it matures.",
    ratingBand: "Exceptional",
    score: 91,
    status: "Published",
    focus: "Strong on ownership, contribution review, and family control.",
    scores: [
      { category: "Ownership of uploaded media", value: 19 },
      { category: "Exportability and exit rights", value: 18 },
      { category: "Transparency of storage model", value: 13 },
      { category: "Contribution portability", value: 9 },
      { category: "Privacy and permission clarity", value: 14 },
      { category: "Post-subscription access rights", value: 8 },
      { category: "Ease of archive recovery and download", value: 10 },
    ],
    strengths: [
      "Positions memorial materials as family-held rather than provider-owned.",
      "Uses review-first contribution logic to avoid silent archive inclusion.",
      "Frames portability and long-term trust as product concerns rather than support exceptions.",
    ],
    concerns: [
      "Public continuity documentation can become even more explicit as long-term access models mature.",
      "Future archive inheritance pathways should remain visible as the product grows.",
    ],
    questions: [
      "Can users export the archive in a recoverable structure?",
      "What remains accessible if payment ends?",
      "How are invited contributions approved before inclusion?",
      "Are privacy and contribution boundaries visible to ordinary family users?",
    ],
    basis: [
      "Public product language and framework alignment statements.",
      "Available policy and architecture descriptions at review time.",
      "Direct observation of the product's stated memorial workflow model.",
    ],
  },
];

export const upcomingReviews = [
  {
    name: "Public memorial platform review queue",
    note: "Future reviews will be published against the same scoring framework and dated clearly.",
  },
  {
    name: "Comparison index expansion",
    note: "The review index is designed to support more providers, clearer filters, and methodology updates over time.",
  },
];

export const journalEntries: JournalEntry[] = [
  {
    slug: "what-happens-when-a-memorial-subscription-ends",
    title: "What happens to memorial data when a subscription ends?",
    publishedOn: "2026-04-05",
    image: {
      src: "/images/Gemini_Generated_Image_jzrbj3jzrbj3jzrb.png",
      alt: "A couple sitting together in a bright living room with a calm and reflective mood",
    },
    readingTime: "6 min read",
    kicker: "Archive continuity",
    summary:
      "Families often understand pricing before they understand access continuity. A trustworthy memorial platform should make the post-subscription state clear before anything sensitive is uploaded.",
    sections: [
      {
        heading: "Continuity is a trust question first",
        paragraphs: [
          "A memorial archive is not interchangeable with ordinary software account data. For many families, the practical question is not simply whether a product is affordable today, but whether the memorial remains reachable and understandable later.",
          "If the answer only appears after billing changes, the family is already in a vulnerable position. That is why Safe Memory treats post-subscription access as a trust category rather than a billing footnote.",
        ],
      },
      {
        heading: "The minimum families deserve",
        paragraphs: [
          "At a minimum, memorial platforms should explain whether the archive remains visible, whether downloads remain available, and what happens to contributions from relatives or invited participants.",
          "A platform does not need to promise infinite free hosting in order to be trustworthy. It does need to make its continuity rules legible enough that a family can make an informed decision up front.",
        ],
      },
      {
        heading: "What better memorial products do",
        paragraphs: [
          "The strongest products explain their archive model in plain language, avoid sudden access cliffs, and provide a practical recovery path if circumstances change.",
          "That combination does more than reduce lock-in risk. It tells families that the memorial exists for remembrance first, not for leverage.",
        ],
      },
    ],
  },
  {
    slug: "why-memorial-lock-in-is-a-trust-problem",
    title: "Why memorial lock-in is a trust problem",
    publishedOn: "2026-04-05",
    image: {
      src: "/images/a459c9c7-8c96-483f-a00e-7e6e17def268.jpg",
      alt: "Family photographs on a table with a privacy control interface hovering above them",
    },
    readingTime: "5 min read",
    kicker: "Trust analysis",
    summary:
      "Lock-in is often treated as a normal software tactic. In memorial contexts, it creates a very different moral and practical problem because leaving can feel like risking the archive itself.",
    sections: [
      {
        heading: "Memorial archives are not ordinary SaaS data",
        paragraphs: [
          "In many software categories, switching costs are frustrating but survivable. Memorial products are different because the material being stored often carries emotional permanence for a family.",
          "When export paths are weak or post-subscription behavior is unclear, families may stay because they trust the provider, but they may also stay because they are afraid of losing something irreplaceable.",
        ],
      },
      {
        heading: "Low lock-in dependence is not anti-business",
        paragraphs: [
          "Reducing lock-in does not mean removing every paid feature or refusing to build a durable company. It means not depending on uncertainty and vulnerability as the primary retention strategy.",
          "Trustworthy memorial platforms can still be sustainable. They simply compete on stewardship, clarity, and product quality rather than archive fear.",
        ],
      },
      {
        heading: "Why the distinction matters",
        paragraphs: [
          "When a memorial service communicates exit rights clearly, it changes the relationship between provider and family. The memorial begins to feel like a service being offered, not a dependency being managed.",
          "That distinction is central to the Safe Memory framework because it is one of the clearest markers of whether a platform deserves trust.",
        ],
      },
    ],
  },
  {
    slug: "a-founders-note-on-memory-ownership-and-dignity",
    title: "A founder's note on memory, ownership, and dignity in memorial technology",
    publishedOn: "2026-04-05",
    image: {
      src: "/images/8b908263-5b14-409c-839a-95b5452b0737.jpeg",
      alt: "A child and older man sitting on a seaside bench at sunset",
    },
    readingTime: "4 min read",
    kicker: "Founder's note",
    summary:
      "Memorial technology should not require families to become legal analysts in the middle of grief. Safe Memory exists because those questions matter before trust can be deserved.",
    sections: [
      {
        heading: "Why this framework exists",
        paragraphs: [
          "Families are often asked to upload their most meaningful memories at exactly the moment when careful technical review is hardest. Yet memorial platforms still make consequential decisions about ownership, portability, contribution, and continuity.",
          "Safe Memory exists to make those decisions more visible and easier to evaluate in public.",
        ],
      },
      {
        heading: "A broader category goal",
        paragraphs: [
          "The framework is connected to the founder of Memorial Agent, and that should be stated plainly. But the purpose of Safe Memory is broader than one product. It is an attempt to articulate what trustworthy memorial technology should look like across the category.",
          "If the framework is useful, it should help families ask better questions and help builders design better systems, whether or not they ever use Memorial Agent.",
        ],
      },
      {
        heading: "What dignity means here",
        paragraphs: [
          "Dignity in memorial technology is not a branding mood. It is reflected in whether a family understands the service they are trusting, whether they can retain what they created, and whether the product's incentives remain legible over time.",
          "That is the standard Safe Memory is trying to make visible.",
        ],
      },
    ],
  },
];

export function formatDisplayDate(date: string) {
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function getReviewBySlug(slug: string) {
  return reviewEntries.find((entry) => entry.slug === slug);
}

export function getJournalEntryBySlug(slug: string) {
  return journalEntries.find((entry) => entry.slug === slug);
}
