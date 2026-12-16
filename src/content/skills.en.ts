import type { Skill } from "@/types/content";

export const skillsEn: Skill[] = [
  {
    name: "JavaScript",
    group: "core",
    usages: [{ project: "mall", usage: "Interactive parts of the product detail page, GA4/GTM e-commerce tagging" }],
  },
  {
    name: "React",
    group: "core",
    usages: [{ project: "legal", usage: "Built most screens (Next.js)" }],
  },
  {
    name: "Next.js",
    group: "core",
    usages: [
      { project: "platform", usage: "Pages Router structure, SSR authentication with higher-order functions" },
      { project: "econtract", usage: "Rebuilt the JSP system in Next.js starting 2025.05" },
      { project: "legal", usage: "Moved an internal C# program to the web" },
      { project: "ehs", usage: "SSR permission handling" },
    ],
  },
  {
    name: "Redux-Saga",
    group: "tools",
    usages: [{ project: "platform", usage: "Redux-Saga structure and shared communication layer" }],
  },
  {
    name: "AG Grid",
    group: "tools",
    usages: [{ project: "legal", usage: "Configuration-based shared grid" }],
  },
  {
    name: "React Hook Form",
    group: "tools",
    usages: [{ project: "econtract", usage: "Part of the stack for the Next.js renewal" }],
  },
  {
    name: "MUI",
    group: "tools",
    usages: [{ project: "ehs", usage: "Accident status dashboard by department with MUI X Charts" }],
  },
  {
    name: "GitHub Actions",
    group: "tools",
    usages: [{ project: "platform", usage: "Zero-downtime deployment with GitHub Actions/Docker/Nginx" }],
  },
  {
    name: "Docker",
    group: "tools",
    usages: [
      { project: "platform", usage: "Zero-downtime deployment with GitHub Actions/Docker/Nginx" },
      { project: "ehs", usage: "Part of the stack" },
    ],
  },
];
