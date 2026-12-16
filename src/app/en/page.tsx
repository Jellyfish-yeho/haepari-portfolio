import type { Metadata, Viewport } from "next";
import { HomeView } from "@/components/home/HomeView";

export const metadata: Metadata = {
  title: { absolute: "Haeri Choi | Frontend Developer" },
  description:
    "Portfolio of Haeri Choi, a frontend developer who has carried services with complex business rules from design through operation",
  alternates: { canonical: "/en", languages: { ko: "/", en: "/en" } },
};

export const viewport: Viewport = { themeColor: "#0a3f66" };

export default function EnHome() {
  return <HomeView locale="en" />;
}
