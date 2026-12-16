import type { Experience } from "@/types/content";

export const experienceEn: Experience = {
  company: {
    name: "BODYFRIEND",
    role: "Frontend Developer",
    period: "2021.11 ~ 2026.11",
    summary:
      "Developed and operated internal and external services such as rental e-contracts, a B2C online store, legal and occupational safety systems. Main owner of the legal management system and the e-contract renewal in a two-person frontend team.",
  },
  projects: [
    {
      id: "platform",
      title: "Shared Next.js foundation",
      foundation: true,
      description: "A shared foundation used by the legal management, e-contract renewal and occupational safety systems",
      stack: ["Next.js (Pages Router)", "Redux-Saga", "GitHub Actions", "Docker", "Nginx"],
      scope:
        "Pages Router, Redux-Saga structure and shared communication layer, SSR authentication with higher-order functions, zero-downtime deployment with GitHub Actions/Docker/Nginx",
      highlight: { title: "Merging concurrent token refreshes into one", caseSlug: "token-refresh" },
    },
    {
      id: "econtract",
      title: "E-contract system",
      period: "2022.08 ~ 2026.11",
      description:
        "A purchase and rental sales system where consultants at about 160 stores across Korea handle everything from quotes to contracts",
      team: "FE 1 (main owner, with partial help from another FE during the initial renewal build) / BE 1 / Planner 1",
      stack: ["JSP in operation → Next.js renewal (2025.05~)", "Redux-Saga", "React Hook Form"],
      scope:
        "Quotes, credit screening (external screening and identity verification APIs), PG payment and cancellation (connected to a payment app through a native bridge in an in-app WebView), contract PDFs with canvas signatures, admin screens for products and pricing policies",
      highlight: { title: "Real-time comparison of rental quotes by option combination", caseSlug: "rental-pricing" },
    },
    {
      id: "legal",
      title: "Legal management system web migration",
      period: "2024.08 ~ 2026.11",
      description: "Moved legal work handled by an internal C# program to the web",
      team: "FE 1 (main owner, with partial help from another FE during the initial build) / BE 1 / No planner",
      stack: ["Next.js", "AG Grid", "Redux-Saga"],
      scope:
        "Analysis of the existing C# program to define the migration scope, most screens, registration modals for each approval type, Word downloads of legal document templates",
      highlight: { title: "Designing a configuration-based shared grid", caseSlug: "config-grid" },
    },
    {
      id: "ehs",
      title: "Occupational safety and health system",
      period: "2026.04 ~ 2026.11",
      team: "FE 2 (about 60% of the work) / BE 2 / Planner 1",
      stack: ["Next.js", "MUI X Charts", "Docker"],
      scope:
        "Health checkup input and assessment forms, row-level validation for bulk Excel uploads, accident status dashboard by department, SSR permission handling",
    },
    {
      id: "mall",
      title: "B2C online store (e-commerce), partial involvement",
      period: "2022.11 ~ 2026.08",
      stack: ["JSP", "JavaScript", "GA4", "GTM"],
      scope:
        "Parts of the product detail page that needed interaction, integrated admin (subscription payment schedules and per-installment cancellation, shipping waybills, coupons and banners), GA4/GTM e-commerce tagging",
      points: ["Separated the tagging functions into a shared module and reused it in Next.js projects."],
    },
  ],
  collaboration: [
    "Code review on GitHub, scheduling in Jira, documentation in Confluence",
    "Ran meetings with the app, backend and business owners and organized requirements on a materials management project",
  ],
  otherProjects: [
    {
      title: "Customer center portal",
      stack: "Next.js",
      description: "FAQ for customers, customer feedback (VOC) submission, integrated search, GA4 logging",
    },
    {
      title: "Electronic employment contracts",
      stack: "Canvas",
      description: "Contract templates for 18 job types, a signature pad that stays sharp on high-resolution screens",
    },
    {
      title: "Other internal systems",
      description:
        "Developed and operated internal systems such as quality management, materials management with QR codes and R&D project management",
    },
  ],
  previous: [
    {
      name: "SeeEyes Co., Ltd.",
      role: "Overseas Sales, Sales Support",
      period: "2018.01 ~ 2020.10",
      items: [
        "Managed about 100 overseas clients in about 20 countries, exhibited and sold on site at 2 to 3 trade shows a year in Europe and the Americas",
        "Export shipments (20 to 30 a month), invoices, inventory, applications for government export support programs",
      ],
    },
  ],
  education: [
    "B.A. in English Language and Literature, Seoul Women's University (minor in Educational Psychology)",
    "Web frontend developer training course, Acorn Academy (2021.04 ~ 2021.09)",
    "Engineer Information Processing, Korean national certification (2023.09)",
  ],
};
