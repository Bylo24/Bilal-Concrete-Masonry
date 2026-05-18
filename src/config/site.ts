/**
 * SITE CONFIG — single source of truth for content.
 */
import { Building2, Footprints, Hammer, Layers, Ruler, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const site = {
  name: "Bilal Concrete & Masonry",
  tagline: "Concrete and masonry built for lasting strength.",
  description:
    "Bilal Concrete & Masonry is a masonry contractor in Calgary, Alberta, delivering concrete flatwork, masonry repairs, retaining walls, and hardscape construction.",

  nav: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ],

  cta: {
    primary: { label: "Get a quote", href: "#contact" },
    secondary: { label: "Contact us", href: "#contact" },
  },

  contact: {
    phone: "+1 647-501-9014",
    phoneHref: "tel:+16475019014",
    email: "",
    address: "168 Whiteview Rd NE, Calgary, AB T1Y 1P5, Canada",
    location: "Calgary, Alberta",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=168%20Whiteview%20Rd%20NE%2C%20Calgary%2C%20AB%20T1Y%201P5%2C%20Canada",
    hours: [
      "Monday-Friday: 9 am-5 pm",
      "Saturday-Sunday: Closed",
    ],
  },

  social: { instagram: "", linkedin: "", twitter: "" },
} as const;

export const hero = {
  eyebrow: "Bilal Concrete & Masonry",
  headline: "Concrete and masonry work built with care.",
  subhead:
    "Driveways, patios, retaining walls, blockwork, repairs, and structural masonry completed with clean prep, reinforced materials, and dependable finishing.",
  primaryCta: { label: "View services", href: "#services" },
  secondaryCta: { label: "Get a quote", href: "#contact" },
  trustSignals: ["Calgary masonry contractor", "Concrete flatwork", "Masonry repairs"],
  backgroundImage:
    "https://cdn.ymaws.com/concretenz.org.nz/resource/resmgr/images/retain.jpg",
} as const;

export const services: {
  eyebrow: string;
  heading: string;
  intro: string;
  items: { num: string; icon: LucideIcon; title: string; description: string }[];
} = {
  eyebrow: "What we do",
  heading: "Concrete and masonry services for stronger spaces.",
  intro: "Bilal Concrete & Masonry handles site preparation, forming, pours, finishes, blockwork, stonework, repairs, and cleanup with a focus on durable results.",
  items: [
    { num: "01", icon: Hammer,      title: "Driveways",            description: "New concrete driveways and replacements formed for daily vehicle use, drainage, reinforcement, and a clean finished surface." },
    { num: "02", icon: Footprints,  title: "Walkways",             description: "Sidewalks, front paths, steps, and access routes finished for safe movement, curb appeal, and long-term durability." },
    { num: "03", icon: Layers,      title: "Slabs and patios",     description: "Reinforced concrete patios, pads, garage slabs, shed bases, and other practical exterior surfaces." },
    { num: "04", icon: Ruler,       title: "Retaining walls",      description: "Concrete and masonry retaining walls planned for clean lines, soil support, drainage, and a finished property edge." },
    { num: "05", icon: Building2,   title: "Block and brickwork",  description: "Block walls, brick repairs, stone accents, columns, and masonry details for homes and commercial properties." },
    { num: "06", icon: ShieldCheck, title: "Repairs and finishing", description: "Crack repairs, resurfacing, edging, control joints, tuckpointing, patching, and final cleanup handled with care." },
  ],
};

export const about = {
  eyebrow: "Our story",
  heading: "Reliable concrete and masonry from start to finish.",
  paragraphs: [
    "Bilal Concrete & Masonry is focused on practical, long-lasting concrete and masonry work for homes, rental properties, and commercial spaces.",
    "The team manages each job from ground preparation through the final finish, using reinforced concrete practices and clean masonry installation methods to help each project stand up to daily use.",
  ],
  badges: ["Concrete", "Masonry", "Residential", "Commercial"],
} as const;

export const work = {
  eyebrow: "Portfolio",
  heading: "Recent project examples.",
  intro:
    "A visual gallery for finished flatwork, retaining walls, masonry repairs, and future project photos as Bilal Concrete & Masonry builds out its portfolio.",
  projects: [
    {
      title: "Driveway pours",
      category: "Driveways",
      image: "https://static.concretenetwork.com/photo-gallery/images/424x318Exact_0x22/concrete-driveways_8/driveway-marston-concrete_72339.JPG",
      href: "#contact",
    },
    {
      title: "Walkways and patios",
      category: "Flatwork",
      image: "https://mypavementguy.com/wp-content/uploads/bigstock-Commercial-Outdoor-Sidewalk-La-54182753.jpg",
      href: "#contact",
    },
    {
      title: "Retaining walls",
      category: "Masonry",
      image: "https://cdn.ymaws.com/concretenz.org.nz/resource/resmgr/images/retain.jpg",
      href: "#contact",
    },
  ],
} as const;

export const testimonials = {
  eyebrow: "Reviews",
  heading: "What customers care about.",
  intro: "The qualities buyers look for when hiring a concrete and masonry contractor.",
  reviews: [
    { name: "Clear estimates", role: "Before work begins", quote: "Straightforward project scope, timelines, and pricing help customers understand exactly what is being quoted." },
    { name: "Clean preparation", role: "On site", quote: "Proper grading, forming, reinforcement, base preparation, and masonry layout are presented as part of the finished result." },
    { name: "Durable finishes", role: "Final surface", quote: "Broom finishes, edges, joints, and cleanup are treated as visible details, not afterthoughts." },
    { name: "Built for use", role: "Long term", quote: "The site speaks to reinforced pours, stable walls, hardwearing surfaces, and the details customers expect from exterior work." },
    { name: "Responsive contact", role: "Quote requests", quote: "Visitors can call, email, or submit a project request without hunting for the next step." },
    { name: "Portfolio growth", role: "Future proof", quote: "The gallery is structured so real completed project photos can replace demo imagery over time." },
  ],
} as const;

export const ctaBand = {
  heading: "Plan your next concrete or masonry project.",
  subhead: "Request a free estimate from Bilal Concrete & Masonry.",
} as const;

export const contact = {
  eyebrow: "Get a quote",
  heading: "Request a quote.",
  intro:
    "Share a few project details or call directly to request a straightforward estimate for your next concrete or masonry project in Calgary.",
  projectTypes: ["Driveway", "Walkway", "Patio or slab", "Retaining wall", "Block or brickwork", "Repair"] as const,
} as const;
