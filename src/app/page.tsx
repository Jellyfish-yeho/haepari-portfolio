import type { Metadata, Viewport } from "next";
import { HomeView } from "@/components/home/HomeView";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { ko: "/", en: "/en" } },
};

export const viewport: Viewport = { themeColor: "#0a3f66" };

export default function Home() {
  return <HomeView locale="ko" />;
}
