/**
 * SITE CONFIG — single source of truth for content.
 */
import { Hammer, Footprints, Layers, Fence, Building2, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const site = {
  name: "SolidEdge Concrete Ltd.",
  tagline: "Reinforced concrete and fencing for Calgary properties.",
  description:
    "SolidEdge Concrete Ltd. delivers durable concrete and fencing work for residential and commercial properties in Calgary and surrounding areas.",

  nav: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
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
  headline: "Need a new driveway or sidewalk.",
  subhead:
    "SolidEdge Concrete Ltd provides durable reinforced concrete work for residential and commercial properties.",
  primaryCta: { label: "View services", href: "#services" },
  secondaryCta: { label: "Contact us", href: "#contact" },
  trustSignals: ["Serving Calgary", "Reinforced concrete", "Quality guaranteed"],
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
  heading: "Concrete services.",
  intro: "The company handles all aspects of concrete pouring and fence construction.",
  items: [
    { num: "01", icon: Hammer,      title: "Concrete driveways",   description: "Professional pouring for residential driveways designed to withstand heavy use and changing weather conditions." },
    { num: "02", icon: Footprints,  title: "Sidewalk construction", description: "Durable sidewalks built with cold and crack resistant concrete to ensure safety and longevity." },
    { num: "03", icon: Layers,      title: "Concrete pouring",     description: "Reinforced concrete work tailored to the specific dimensions and structural needs of your property." },
    { num: "04", icon: Fence,       title: "Fence making",         description: "Quality installation of wood and metal fences built to secure your perimeter and complement your landscape." },
    { num: "05", icon: Building2,   title: "Commercial projects",  description: "Large scale concrete pouring for commercial pathways and parking spaces handled by an experienced team." },
    { num: "06", icon: ShieldCheck, title: "Quality guarantee",    description: "Every project comes with a commitment to prompt service and durable workmanship that stands the test of time." },
  ],
};

export const about = {
  eyebrow: "Our story",
  heading: "About SolidEdge Concrete.",
  paragraphs: [
    "SolidEdge Concrete Ltd is a dedicated concrete and fencing contractor serving Calgary and the surrounding areas. The team focuses on delivering reliable structures that enhance the value and utility of local properties.",
    "The company manages the entire process from ground preparation to the final finish. By using reinforced materials, the structures are built to resist cracking and survive harsh winter conditions.",
  ],
  badges: ["Serving Calgary", "Quality work"],
  image:
    "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1200&q=80",
} as const;

export const work = {
  eyebrow: "Portfolio",
  heading: "Recent projects.",
  intro:
    "A selection of recent concrete and fencing work. The gallery is updated as new projects are completed.",
  projects: [
    { title: "Project gallery", category: "Driveway", href: "#" },
    { title: "Project gallery", category: "Sidewalk", href: "#" },
    { title: "Project gallery", category: "Fencing",  href: "#" },
  ],
} as const;

export const testimonials = {
  eyebrow: "Reviews",
  heading: "Client reviews.",
  intro: "Recent feedback from residential and commercial clients across Calgary.",
  reviews: [
    { name: "Robert H.", role: "Calgary",           quote: "The team replaced our old cracked driveway with a smooth reinforced concrete surface and the work was completed on schedule." },
    { name: "Sarah M.",  role: "Calgary",           quote: "They built a wooden fence along our property line and the construction is straight, sturdy, and looks great." },
    { name: "David K.",  role: "Calgary",           quote: "Excellent sidewalk installation with a clean finish and they cleaned up the entire work area before leaving." },
    { name: "James L.",  role: "Commercial client", quote: "Reliable communication and straightforward pricing for our commercial pathway project." },
    { name: "Emily T.",  role: "Calgary",           quote: "The concrete work survived the winter without any cracking, which shows the quality of their materials." },
    { name: "Michael S.",role: "Calgary",           quote: "Professional service from the initial quote to the final pour and we highly recommend their services." },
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
