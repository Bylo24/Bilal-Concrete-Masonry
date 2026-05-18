/**
 * SITE CONFIG — single source of truth for content.
 */
import { Hammer, Footprints, Layers, Fence, Building2, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import heroImage from "../../Heroimage.png";

export const site = {
  name: "SolidEdge Concrete Ltd.",
  tagline: "Reinforced concrete and fencing for Calgary properties.",
  description:
    "SolidEdge Concrete Ltd. delivers durable concrete and fencing work for residential and commercial properties in Calgary and surrounding areas.",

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
    phone: "+1 (403) 427-7150",
    phoneHref: "tel:+14034277150",
    email: "info@solidedgeconcrete.ca",
    location: "Calgary and surrounding areas",
  },

  social: { instagram: "", linkedin: "", twitter: "" },
} as const;

export const hero = {
  eyebrow: "SolidEdge Concrete Ltd.",
  headline: "Driveways, sidewalks, and concrete built to last.",
  subhead:
    "Driveways, sidewalks, patios, slabs, and fencing completed with reinforced materials, clean site prep, and dependable finishing.",
  primaryCta: { label: "View services", href: "#services" },
  secondaryCta: { label: "Get a quote", href: "#contact" },
  trustSignals: ["Calgary and area", "Residential and commercial", "Reinforced concrete"],
  backgroundImage:
    "https://solelandscaping.com.au/wp-content/uploads/2025/02/Concreting-The-Right-Way.jpg",
} as const;

export const services: {
  eyebrow: string;
  heading: string;
  intro: string;
  items: { num: string; icon: LucideIcon; title: string; description: string }[];
} = {
  eyebrow: "What we do",
  heading: "Services for stronger exterior spaces.",
  intro: "SolidEdge handles the full scope: preparation, forming, pouring, finishing, cleanup, and fence installation where required.",
  items: [
    { num: "01", icon: Hammer,      title: "Driveways",            description: "New concrete driveways and replacements formed for daily vehicle use, drainage, and Calgary freeze-thaw conditions." },
    { num: "02", icon: Footprints,  title: "Sidewalks",            description: "Clean pedestrian paths, front walks, and access routes finished for safety, durability, and curb appeal." },
    { num: "03", icon: Layers,      title: "Slabs and patios",     description: "Reinforced pours for patios, pads, garage slabs, shed bases, and other practical exterior surfaces." },
    { num: "04", icon: Fence,       title: "Fence installation",    description: "Wood and metal fencing built straight, secure, and proportioned to suit the property line and landscape." },
    { num: "05", icon: Building2,   title: "Commercial concrete",   description: "Concrete pathways, parking areas, service pads, and property upgrades for small commercial sites." },
    { num: "06", icon: ShieldCheck, title: "Prep and finishing",    description: "Site preparation, reinforcement, levelling, control joints, broom finishes, edging, and final cleanup." },
  ],
};

export const about = {
  eyebrow: "Our story",
  heading: "Reliable concrete and fencing from start to finish.",
  paragraphs: [
    "SolidEdge Concrete Ltd is a Calgary contractor focused on practical, long-lasting exterior work for homes, rental properties, and commercial spaces.",
    "The team manages each job from ground preparation through the final finish, using reinforced materials and clean installation practices to help concrete surfaces stand up to heavy use and winter movement.",
  ],
  badges: ["Calgary and area", "Residential", "Commercial"],
} as const;

export const work = {
  eyebrow: "Portfolio",
  heading: "Recent project examples.",
  intro:
    "A visual gallery for finished work, service examples, and future project photos as SolidEdge builds out its portfolio.",
  projects: [
    {
      title: "Driveway pours",
      category: "Driveways",
      image: "https://static.concretenetwork.com/photo-gallery/images/424x318Exact_0x22/concrete-driveways_8/driveway-marston-concrete_72339.JPG",
      href: "#contact",
    },
    {
      title: "Walkways and patios",
      category: "Sidewalks",
      image: "https://mypavementguy.com/wp-content/uploads/bigstock-Commercial-Outdoor-Sidewalk-La-54182753.jpg",
      href: "#contact",
    },
    {
      title: "Fence installation",
      category: "Fencing",
      image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1200&q=80",
      href: "#contact",
    },
  ],
} as const;

export const testimonials = {
  eyebrow: "Reviews",
  heading: "What customers care about.",
  intro: "The qualities buyers look for when hiring a concrete and fencing contractor.",
  reviews: [
    { name: "Clear estimates", role: "Before work begins", quote: "Straightforward project scope, timelines, and pricing help customers understand exactly what is being quoted." },
    { name: "Clean preparation", role: "On site", quote: "Proper grading, forming, reinforcement, and base preparation are presented as part of the finished result." },
    { name: "Durable finishes", role: "Final surface", quote: "Broom finishes, edges, joints, and cleanup are treated as visible details, not afterthoughts." },
    { name: "Local conditions", role: "Calgary weather", quote: "The site speaks to winter movement, heavy use, and the reinforced approach customers expect locally." },
    { name: "Responsive contact", role: "Quote requests", quote: "Visitors can call, email, or submit a project request without hunting for the next step." },
    { name: "Portfolio growth", role: "Future proof", quote: "The gallery is structured so real completed project photos can replace demo imagery over time." },
  ],
} as const;

export const ctaBand = {
  heading: "Plan your next concrete or fencing project.",
  subhead: "Request a free estimate from the SolidEdge Concrete team.",
} as const;

export const contact = {
  eyebrow: "Get a quote",
  heading: "Request a quote.",
  intro:
    "Fill out the form below to receive a straightforward estimate for your next concrete or fencing project.",
  projectTypes: ["Driveway", "Sidewalk", "Fencing", "Commercial"] as const,
} as const;
