import type { Metadata } from "next";

export const metadata: Metadata = {
  openGraph: { type: "website", siteName: "haepari.dev", locale: "en_US" },
};

export default function EnLayout({ children }: LayoutProps<"/en">) {
  return children;
}
