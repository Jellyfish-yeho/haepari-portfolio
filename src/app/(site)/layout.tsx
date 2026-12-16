import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col bg-paper print:block print:min-h-0 print:bg-white">
      <SkipLink locale="ko" />
      <Header tone="paper" locale="ko" />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer tone="paper" locale="ko" />
    </div>
  );
}
