import {
  BadgeCheck,
  ChefHat,
  Cpu,
  Crown,
  HardHat,
  HeartPulse,
  Layers3,
  Shirt,
  Sparkles,
  Utensils,
} from "lucide-react";

export const categories = [
  {
    name: "Chef Uniform",
    editorial: "Heat-ready tailoring",
    description: "Tailored jackets, coats, and culinary sets built for hot kitchens and sharp presentation.",
    accent: "#f4efe7",
    Icon: ChefHat,
  },
  {
    name: "Medical Scrubs",
    editorial: "Clinical color systems",
    description: "Clean clinical silhouettes with breathable fabrics, flexible sizing, and team colorways.",
    accent: "#4fbfc8",
    Icon: HeartPulse,
  },
  {
    name: "Polo Shirts",
    editorial: "Front-of-house polish",
    description: "Premium polos for front desk, retail, corporate, and event teams with precise logo placement.",
    accent: "#7cf5d4",
    Icon: Shirt,
  },
  {
    name: "Aprons",
    editorial: "Hospitality texture",
    description: "Hospitality aprons with elevated fabric texture, durable finishes, and print-ready branding zones.",
    accent: "#ffb84d",
    Icon: Utensils,
  },
  {
    name: "Safety Uniforms",
    editorial: "Visibility with precision",
    description: "High-visibility uniforms with reflective detail, resilient materials, and production-ready specs.",
    accent: "#ffda72",
    Icon: HardHat,
  },
];

export const homepageStats = [
  {
    value: "01",
    label: "premium ordering environment",
  },
  {
    value: "5",
    label: "specialized uniform worlds",
  },
  {
    value: "XS-XXL",
    label: "production-ready sizing",
  },
];

export const platformSignals = [
  {
    title: "Brand Control",
    body: "A controlled artwork path keeps preview confidence high while production files stay protected.",
    Icon: Crown,
  },
  {
    title: "Precision Pipeline",
    body: "Uniform choices translate into fabric, sizing, decoration, and approval checkpoints without friction.",
    Icon: Cpu,
  },
  {
    title: "Luxury Interface",
    body: "The buying journey feels editorial, fast, and tactile while staying grounded in production logic.",
    Icon: Sparkles,
  },
];

export const brandPillars = [
  "Custom uniforms",
  "Protected design previews",
  "Logo-ready workflows",
  "Quote-to-production handoff",
  "Premium textile systems",
  "Admin approvals",
];

export const atelierMoments = [
  {
    label: "Material",
    title: "Every fabric decision becomes a production signal.",
    body: "Future fabric, decoration, and finish options are framed as a premium buying experience instead of a form.",
    Icon: Layers3,
  },
  {
    label: "Identity",
    title: "Branding feels visible, controlled, and intentional.",
    body: "Logo placement and approval flows are designed to protect both the client brand and Zodiac production files.",
    Icon: BadgeCheck,
  },
  {
    label: "Scale",
    title: "Built for teams, not one-off merchandise.",
    body: "The interface leads buyers toward size runs, quantities, quotations, and repeatable order decisions.",
    Icon: Shirt,
  },
];
