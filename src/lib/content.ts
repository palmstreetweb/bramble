import { business } from "./business";

export interface NavLink { name: string; href: string }
export interface ImageRef { src: string; alt: string }

export interface Florist {
  slug: string;
  name: string;
  role: string;
  region: string;
  bio: string;
  bioLong: string[];
  image: ImageRef;
  speciality: string[];
  favourites: { name: string; note: string }[];
}

export interface SubscriptionTier {
  tier: string;
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  popular?: boolean;
}

export interface Arrangement {
  name: string;
  season: string;
  blurb: string;
  stems: string;
  price: string;
  image: ImageRef;
}

export interface Workshop {
  date: string;
  title: string;
  detail: string;
  spots: string;
  price: string;
  status: "open" | "waitlist" | "full";
}

export interface SiteContent {
  nav: { links: NavLink[]; cta: NavLink };
  hero: {
    eyebrow: string;
    headline: string[];
    sublede: string;
    chips: { label: string; tone: "rose" | "sage" | "ochre" }[];
    image: ImageRef;
    cta: { primary: NavLink; secondary: NavLink };
  };
  story: {
    eyebrow: string;
    heading: string;
    body: string[];
    pull: string;
  };
  subscriptions: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: SubscriptionTier[];
  };
  arrangements: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Arrangement[];
  };
  florists: {
    eyebrow: string;
    heading: string;
    intro: string;
    people: Florist[];
  };
  workshops: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Workshop[];
  };
  order: {
    eyebrow: string;
    heading: string;
    intro: string;
    occasions: { value: string; label: string; description?: string }[];
    sizes: { value: string; label: string; description?: string }[];
    palettes: { value: string; label: string; description?: string }[];
  };
  faq: {
    heading: string;
    items: { question: string; answer: string }[];
  };
  footer: {
    copyright: string;
    statement: string;
    links: NavLink[];
  };
  metadata: { title: string; description: string; ogImage: string };
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "Subscriptions", href: "#subscriptions" },
      { name: "Arrangements", href: "#arrangements" },
      { name: "Studio", href: "#florists" },
      { name: "Workshops", href: "#workshops" },
    ],
    cta: { name: "Order a bouquet", href: "#order" },
  },

  hero: {
    eyebrow: "Greenpoint, Brooklyn · est. 2021",
    headline: ["Bouquets that arrive", "like a small Saturday."],
    sublede:
      "A flower studio on Java Street. We deliver Wednesday and Saturday, run weddings on summer weekends, and set up a market stand at McCarren Park every Saturday from May through October.",
    chips: [
      { label: "Weekly bouquets", tone: "rose" },
      { label: "Weddings & events", tone: "sage" },
      { label: "Workshops", tone: "ochre" },
      { label: "Saturday market", tone: "rose" },
    ],
    image: {
      src: "/images/hero.jpg",
      alt: "A florist arranging a soft pastel bouquet on a wooden studio bench.",
    },
    cta: {
      primary: { name: "Start a subscription", href: "#subscriptions" },
      secondary: { name: "Order a one-time bouquet", href: "#order" },
    },
  },

  story: {
    eyebrow: "Our story",
    heading: "Brambly, on purpose.",
    body: [
      "Bramble started in a kitchen in 2021 with one upright cooler, a borrowed transit van, and a Wednesday delivery route nobody else seemed to want. Four years later we are still in Greenpoint, still on Java Street, and still partial to the kind of bouquet that looks like it has been gathered, not arranged.",
      "We source close — from upstate growers in spring and summer, the Brooklyn Grange in autumn, and the Manhattan flower market in deep winter. The seasonal box changes every Tuesday. The market stand changes every Saturday. Nothing arrives in plastic.",
    ],
    pull: "The best bouquet looks like a walk in the park, not a delivery slip.",
  },

  subscriptions: {
    eyebrow: "Subscriptions",
    heading: "A weekly bouquet, on the bench.",
    intro:
      "Three sizes. Wednesday or Saturday delivery in Brooklyn, Manhattan below 96th, Queens west of Sunnyside. Pause or skip any week with a single tap. The first bouquet ships within five days of starting.",
    items: [
      {
        tier: "S",
        name: "Posy",
        price: "$32 / week",
        cadence: "Wednesdays · or Saturdays",
        blurb: "A small hand-tied bouquet — about a dozen seasonal stems. Fits a single jar.",
        features: [
          "8–14 seasonal stems",
          "Recyclable kraft wrap",
          "Free delivery in the zone",
          "Skip or pause anytime",
        ],
      },
      {
        tier: "M",
        name: "Bramble",
        price: "$48 / week",
        cadence: "Wednesdays · or Saturdays",
        blurb: "The studio bouquet. Loose, gathered, with a backbone of two focal blooms.",
        features: [
          "18–24 seasonal stems",
          "Brown paper wrap, hemp tie",
          "Free delivery in the zone",
          "Companion add-on (vase) at signup",
        ],
        popular: true,
      },
      {
        tier: "L",
        name: "Garden",
        price: "$78 / week",
        cadence: "Wednesdays · or Saturdays",
        blurb: "A full table bouquet. Big enough for the dining table or the front desk.",
        features: [
          "30–40 stems · table arrangement",
          "Vase included, returned at next delivery",
          "Free delivery in the zone",
          "Holiday surge upgrades included",
        ],
      },
    ],
  },

  arrangements: {
    eyebrow: "This week's arrangements",
    heading: "What's blooming, on Saturday.",
    intro:
      "A rotating menu from the studio. Order by Tuesday at noon for Wednesday or Saturday. The bench is open at the market stand from 9 a.m. on Saturdays.",
    items: [
      {
        name: "The Greenpoint",
        season: "Late spring",
        blurb: "Peony, garden rose, snowberry, and a sprig of mint from the windowsill.",
        stems: "24 stems",
        price: "$58",
        image: { src: "/images/arr-01.jpg", alt: "A soft pastel bouquet of peonies and garden roses." },
      },
      {
        name: "The Brambly",
        season: "All seasons",
        blurb: "Loose, gathered, anchored on two focal blooms and lots of foliage.",
        stems: "20 stems",
        price: "$48",
        image: { src: "/images/arr-02.jpg", alt: "A wild gathered bouquet on a wooden table." },
      },
      {
        name: "The Java Street",
        season: "Summer",
        blurb: "Dahlia, zinnia, scabiosa, with grasses from the upstate grower.",
        stems: "26 stems",
        price: "$64",
        image: { src: "/images/arr-03.jpg", alt: "A bright summer bouquet with dahlias." },
      },
      {
        name: "Saturday Market",
        season: "All seasons",
        blurb: "Whatever came up that week — a wild card from the cooler.",
        stems: "16 stems",
        price: "$38",
        image: { src: "/images/arr-04.jpg", alt: "A simple kraft-wrapped market bouquet." },
      },
      {
        name: "The McCarren",
        season: "Autumn",
        blurb: "Garden mums, oak branches, and the year's last dahlias.",
        stems: "28 stems",
        price: "$68",
        image: { src: "/images/arr-05.jpg", alt: "An autumn bouquet with garden mums and oak branches." },
      },
      {
        name: "Posy",
        season: "All seasons",
        blurb: "A small bouquet on a tight budget. Three to four stem types.",
        stems: "10 stems",
        price: "$28",
        image: { src: "/images/arr-06.jpg", alt: "A small posy in a hand." },
      },
    ],
  },

  florists: {
    eyebrow: "The studio",
    heading: "Three florists, one van.",
    intro:
      "Bramble is a small studio. Click any photo for the full studio bio, the speciality, and a few favourites from the cooler.",
    people: [
      {
        slug: "ines-park",
        name: "Inés Park",
        role: "Founder, head florist",
        region: "Greenpoint, BK",
        bio: "Started Bramble in 2021. Builds the subscription menu every Tuesday morning.",
        bioLong: [
          "Founded Bramble in 2021 after seven years between a wedding house in Manhattan and a wholesale stand in the flower district.",
          "Designs the weekly subscription menu every Tuesday morning at 7 a.m. on the studio bench. The first bouquet of the week is always built without scissors — gathered, then tied.",
          "Drives the Saturday van. Will talk peonies with anyone who asks.",
        ],
        image: { src: "/images/person-01.jpg", alt: "A florist arranging blooms at a studio bench." },
        speciality: ["Wedding florals", "Subscription menu", "Foraged foliage"],
        favourites: [
          { name: "Peonies (Sarah Bernhardt)", note: "Two weeks in May — the only ones worth waiting for." },
          { name: "Garden rose (Koko Loko)", note: "Lavender-brown, our wedding standby." },
          { name: "Snowberry", note: "The unsung hero of the autumn bouquet." },
        ],
      },
      {
        slug: "noor-haddad",
        name: "Noor Haddad",
        role: "Studio florist, weddings lead",
        region: "Bushwick, BK",
        bio: "Runs Friday and Saturday weddings. Designs the install drawings.",
        bioLong: [
          "Joined the studio in 2023, came from a tasting-menu restaurant where the table flowers were rebuilt twice a day.",
          "Leads the wedding install team from May through October — every aisle, archway, and reception table for the season's eighteen events.",
          "Hand-draws every install in graphite on tracing paper before the bouquet is even ordered. Files them in a cabinet beside the cooler.",
        ],
        image: { src: "/images/person-02.jpg", alt: "A florist sketching an installation drawing." },
        speciality: ["Weddings", "Installs", "Drawing"],
        favourites: [
          { name: "Sweet pea", note: "April through June, the most fragrant flower in the cooler." },
          { name: "Café au lait dahlia", note: "Late summer headliner for almost every wedding." },
          { name: "Smoke bush", note: "Foliage that does the work of three stems." },
        ],
      },
      {
        slug: "tomas-vargas",
        name: "Tomás Vargas",
        role: "Studio florist, market stand",
        region: "Greenpoint, BK",
        bio: "Runs the market stand on Saturdays. Knows every regular by name.",
        bioLong: [
          "Came to the studio in 2024 from a flower farm upstate where the work began at four in the morning and the cooler ran on a kerosene generator.",
          "Has run the McCarren Park market stand every Saturday since May 2024. Has not yet missed one.",
          "Builds the market posies right at the stand, by hand, all day. The bouquets at five o'clock are wilder than the ones at nine.",
        ],
        image: { src: "/images/person-03.jpg", alt: "A florist building a small posy at a market stand." },
        speciality: ["Market stand", "Posies", "Foraging"],
        favourites: [
          { name: "Cosmos", note: "Cheap, generous, and looks like a watercolour." },
          { name: "Zinnia", note: "Field-grown, the colour of a paint chip." },
          { name: "Pussy willow", note: "The market favourite in February." },
        ],
      },
    ],
  },

  workshops: {
    eyebrow: "Workshops",
    heading: "Make one yourself.",
    intro:
      "A two-hour Saturday session at the Java Street studio. Two arrangements to take home, the cooler open, the kettle on. Limited to eight seats.",
    items: [
      { date: "Sat 06 Jun", title: "Spring foraging", detail: "Wild stems with Inés. Take home one wild bouquet + one jar arrangement.", spots: "2 left", price: "$95", status: "open" },
      { date: "Sat 13 Jun", title: "Peony season finale", detail: "The last of the upstate peonies, while supplies last. With Noor.", spots: "Full", price: "$110", status: "full" },
      { date: "Sat 27 Jun", title: "Posy on the bench", detail: "Small bouquets, kraft wrap, hand-tied. With Tomás.", spots: "5 left", price: "$75", status: "open" },
      { date: "Sat 11 Jul", title: "Wedding install primer", detail: "How a wedding actually gets built. Two-hour walkthrough + small bouquet.", spots: "Waitlist", price: "$130", status: "waitlist" },
      { date: "Sat 25 Jul", title: "Late summer dahlias", detail: "Café au lait, Burlesca, and Penhill. Loose, dramatic, no scissors.", spots: "4 left", price: "$110", status: "open" },
    ],
  },

  order: {
    eyebrow: "Order",
    heading: "Send a one-time bouquet.",
    intro:
      "For one-off birthdays, get-wells, and the just-because. Pick an occasion, a size, and a palette. The studio confirms by email within twenty minutes during business hours.",
    occasions: [
      { value: "birthday", label: "Birthday", description: "Often the Brambly or Greenpoint — bright and gathered." },
      { value: "thanks", label: "Thank you", description: "A small Posy works most of the time." },
      { value: "sorry", label: "I'm sorry", description: "Garden-style. Quiet, in soft colours." },
      { value: "newhome", label: "New home", description: "A Bramble in a vase, returnable next visit." },
      { value: "sympathy", label: "Sympathy", description: "Soft palette. Subtle scent. No bright stems." },
      { value: "wedding", label: "Wedding gift", description: "Larger Garden bouquet. We add a hand-written note." },
      { value: "other", label: "Other (note in remarks)" },
    ],
    sizes: [
      { value: "posy", label: "Posy ($28)", description: "10 stems · fits a jar." },
      { value: "bramble", label: "Bramble ($48)", description: "20 stems · table bouquet." },
      { value: "garden", label: "Garden ($78)", description: "30+ stems · with a vase." },
    ],
    palettes: [
      { value: "soft", label: "Soft pastel", description: "Blush, peach, butter yellow, ivory." },
      { value: "warm", label: "Warm tones", description: "Terracotta, ochre, dusty rose, cocoa." },
      { value: "garden", label: "Garden colour", description: "All across the colour wheel, gathered." },
      { value: "white", label: "White & green", description: "Foliage-forward, sometimes scented." },
      { value: "wild", label: "Studio's choice", description: "What is freshest on the day." },
    ],
  },

  faq: {
    heading: "Frequently asked.",
    items: [
      {
        question: "Where do you deliver?",
        answer:
          "Brooklyn (all), Manhattan below 96th Street, and Queens west of Sunnyside, on Wednesdays and Saturdays. Outside the zone we'll send the bouquet by courier at additional cost — check at order. The flower stand at McCarren Park is open Saturdays 9 a.m. to 4 p.m. from May through October.",
      },
      {
        question: "How does the subscription work?",
        answer:
          "Pick a size and a day. The first bouquet ships within five days of starting. Pause or skip any week with one tap from the account page; cancel any time with no fee. Holiday surge weeks (Valentine's, Mother's Day, Thanksgiving) ship at the regular weekly rate.",
      },
      {
        question: "Do you do weddings?",
        answer:
          "May through October. Our minimum is $3,800. Email weddings@bramble.palmstreetweb.design with the date and the venue and Noor will set up a first call within a week. We confirm bookings six to nine months out.",
      },
      {
        question: "What about same-day orders?",
        answer:
          "Order by 11 a.m. for Wednesday or Saturday same-day delivery inside the zone. The market stand at McCarren is always same-day, Saturday only.",
      },
    ],
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} ${business.name} Studio · A Greenpoint flower house.`,
    statement: "Sourced from upstate growers in spring and summer, the Brooklyn Grange in autumn, and the Manhattan flower market in deep winter. Nothing arrives in plastic.",
    links: [
      { name: "Stockists", href: "#footer" },
      { name: "Sustainability", href: "#footer" },
      { name: "Privacy", href: "#footer" },
      { name: "Press", href: "#footer" },
    ],
  },

  metadata: {
    title: `${business.name} — Flower studio in Greenpoint, Brooklyn`,
    description:
      "Bramble is a flower studio on Java Street in Greenpoint. Weekly subscription bouquets, wedding florals, workshops, and a Saturday market stand at McCarren Park.",
    ogImage: "/opengraph-image",
  },
};
