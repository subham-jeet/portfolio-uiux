/* =========================================================================
   Extensible Case Study & Project Data
   Add future projects here following the exact same structure.
   Confidentiality rule: never store confidential names, assets, or metrics.
   ========================================================================= */

window.PORTFOLIO_PROJECTS = {
  "multi-platform": {
    category: "SequSpace · Web & Mobile · Process Overview",
    title: "Multi-Platform Product Design",
    overview:
      "End-to-end UI/UX design across web and mobile product experiences at SequSpace Technology Private Limited. Focused on turning complex requirements into predictable, usable flows built for real engineering execution.",
    problem:
      "Growing digital products often accumulate inconsistent patterns and fragmented user journeys across web and mobile platforms, increasing friction for both users and developers.",
    role:
      "UI/UX Designer (Full-time, Oct 2026 – Present) & former UI/UX Design Intern (Apr – Sep 2026). Responsible for flows, wireframes, high-fidelity UI, interactive prototypes, developer handoff, and team design reviews.",
    process: [
      "Requirement analysis & UX insight synthesis with product leadership.",
      "Mapping structured user flows and identifying key edge cases early.",
      "Wireframing layouts and validating structure through rapid iteration.",
      "Crafting high-fidelity Figma screens with Auto Layout and interactive prototypes.",
      "Collaborating with frontend developers and QA to refine shipped quality."
    ],
    uxApproach:
      "Designing with real implementation in mind—explicitly documenting empty states, error handling, responsive behavior, and interaction feedback before handoff.",
    decisions: [
      "Prioritizing clear hierarchy and predictable navigation patterns across devices.",
      "Using reusable components over one-off layouts to speed up iteration cycles.",
      "Running constructive design reviews with junior designers to maintain consistency."
    ],
    outcome:
      "Consistent, developer-ready product interfaces across multiple experiences. Specific internal product names and metrics remain confidential per company policy.",
    disclaimer:
      "Confidentiality notice: No internal product names, proprietary features, documents, or screenshots are published."
  },
  "design-system": {
    category: "SequSpace · Design Systems · Process Overview",
    title: "Reusable Component System",
    overview:
      "A shared Figma design system created and maintained to unify typography, colors, spacing, components, variants, and interface states across multiple digital experiences.",
    problem:
      "Without shared tokens and component standards, designers and developers duplicate effort and introduce subtle visual inconsistencies as products evolve.",
    role:
      "Maintained core foundations, component libraries, Auto Layout structures, variants, states, and accompanying documentation.",
    process: [
      "Auditing repeating UI elements, colors, and type styles across screens.",
      "Defining semantic color, typography, and spacing tokens.",
      "Building flexible Figma components with Auto Layout and variant properties.",
      "Documenting interactive states (default, hover, focus, disabled, error).",
      "Onboarding new designers and interns with structured training guides."
    ],
    uxApproach:
      "Making the right component the easiest one to use—reducing guesswork during high-fidelity design and keeping developer handoff clear.",
    decisions: [
      "Separating foundational tokens from component-level overrides.",
      "Covering real interactive states inside every primary component set.",
      "Aligning Figma naming conventions closely with frontend implementation."
    ],
    outcome:
      "A maintainable foundation supporting faster design turnaround and consistent brand execution across web and mobile surfaces.",
    disclaimer:
      "Confidentiality notice: The visual preview shown on this page uses this portfolio's own coastal tokens rather than proprietary company assets."
  },
  "punjabi-hub": {
    category: "Personal Concept · Mobile App · UX Study",
    title: "Punjabi Hub",
    overview:
      "Punjabi Hub is a focused Indian food-discovery and ordering concept built around two complementary entry points: regional cuisines (Punjabi, North Indian, South Indian, Western, and Countryside / traditional) and mood-based cravings (comforting, spicy, light, festive, homestyle). Inspired by warm cream, saffron orange, crimson red, and emerald green brand cues, it cuts through sprawling restaurant catalogs so people reach the right dish faster.",
    problem:
      "General food-delivery apps prioritize restaurant brands and sponsored feeds over what a person actually feels like eating. Finding a specific regional dish—or deciding by craving rather than restaurant name—requires repetitive searching across unrelated menus.",
    role:
      "Solo Product & UI/UX Designer (Personal Concept). Responsible for product framing, information architecture, discovery logic, visual direction, mobile UI screens, and interactive prototype presentation.",
    process: [
      "Problem framing & differentiator mapping: pairing regional cuisine browsing with mood-driven discovery.",
      "Information architecture: organizing 5 cuisine hubs, 5 mood filters, dishes, kitchens, and checkout.",
      "Primary user flow: Home & Discovery → Cuisine or Mood → Menu & Categories → Kitchen Listing → Food Details → Cart & Order.",
      "Brand & visual direction: applying the supplied Punjabi Hub palette (warm cream, saffron orange, crimson red, emerald green, deep charcoal) and serif wordmark.",
      "High-fidelity mobile UI screens built into an interactive auto-looping smartphone showcase."
    ],
    uxApproach:
      "Dual-lens discovery hypothesis: some users know the exact cuisine they want ('Punjabi', 'South Indian'), while undecided users think in feelings ('comforting', 'spicy', 'light', 'festive', 'homestyle'). Keeping both lenses visible on the home screen aims to shorten decision fatigue without forcing a single rigid path.",
    decisions: [
      "Dish-first and mood-first entry points above deep restaurant catalogs (design hypothesis).",
      "Clear veg / non-veg and spice cues using the emerald green and crimson red tokens from the brand palette.",
      "Warm cream surfaces (#FEF3C7) paired with high-contrast charcoal ink (#1A1714) for approachable food photography.",
      "Single-thumb bottom navigation (Discover, Cuisines, Moods, Cart) to keep ordering actions within easy reach.",
      "Transparent kitchen cards showing distance, prep window, and signature dishes before committing to a menu."
    ],
    outcome:
      "Completed interactive mobile UI showcase covering 7 connected screens in a continuous loop. No user research interviews, A/B tests, or usability metrics have been conducted yet—the discovery hypotheses above are framed for future validation with real diners.",
    disclaimer:
      "Evidence note: This is an independent concept study. All UX reasoning is labeled as design hypotheses rather than validated research findings or live metrics."
  }
};
