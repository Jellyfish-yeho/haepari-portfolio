import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

const toUrl = (path: string) => `${profile.siteUrl}${path}`;

const PAIRED_PAGES = [
  { ko: "/", en: "/en" },
  { ko: "/experience", en: "/en/experience" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paired = PAIRED_PAGES.flatMap(({ ko, en }) => {
    const languages = { ko: toUrl(ko), en: toUrl(en) };
    return [
      { url: toUrl(ko), alternates: { languages } },
      { url: toUrl(en), alternates: { languages } },
    ];
  });
  return [...paired, { url: toUrl("/cases") }];
}
