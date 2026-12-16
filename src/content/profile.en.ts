import type { Profile } from "@/types/content";

export const profileEn: Profile = {
  name: "Haeri Choi",
  role: "Frontend Developer",
  years: 5,
  headline: ["Turning complex rules", "into easy-to-use screens"],
  tagline: ["Designed shared foundations and led the migration", "of legacy systems to new architectures."],
  summary:
    "I am a frontend developer with five years of experience who defines requirements together with business and backend teams and carries the work from design through operation. I led the frontend of a rental e-contract system used in about 160 stores across Korea and of the web migration of a legal management system, and on a project with app, backend and business teams, I ran the meetings and aligned requirements and schedules. My background in overseas sales has made me comfortable working with many different roles and departments.",
  strengths: [
    {
      title: "From requirements to operation",
      description:
        "I have defined requirements with business and backend teams and handled design, deployment and operation. When problems came up in production, I searched the logs and reproduced the situation to narrow down the cause, and when no one else was available I read the backend code to find and report the cause.",
    },
    {
      title: "Turning repetition into structure",
      description:
        "About 20 screens each needed their own table. I combined them into a configuration-based shared grid, so the list table on a new screen only needs column settings. I also moved API calls into a shared communication layer.",
    },
    {
      title: "Communication and documentation",
      description:
        "When a problem comes up, I write it up and share it right away, and I set team rules together with my teammates. On a materials management project, I ran the meetings with the app, backend and business owners.",
    },
  ],
  email: "kurer456@gmail.com",
  github: "https://github.com/Jellyfish-yeho",
  siteUrl: "https://haepari.dev",
};
