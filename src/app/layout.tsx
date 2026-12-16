import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
// 한글 본문 폰트: 화면에 나온 글자가 들어 있는 조각(약 40KB)만 받는 분할 파일
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { VisitAnalytics } from "@/components/analytics/VisitAnalytics";
import { profile } from "@/content/profile";
import "./fonts/pretendard-fallback.css";
import "./globals.css";

// 도트 폰트: 레이블과 날짜 같은 작은 장식 글자에만 쓰므로 미리 받지 않는다
const galmuri = localFont({
  src: [
    { path: "./fonts/Galmuri11.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Galmuri11-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-galmuri",
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: "최해리 | 프론트엔드 개발자",
    template: "%s | 최해리",
  },
  description: "업무 규칙이 복잡한 서비스의 프론트엔드를 설계부터 운영까지 맡아 온 개발자 최해리의 포트폴리오",
  openGraph: { type: "website", siteName: "haepari.dev", locale: "ko_KR" },
};

export const viewport: Viewport = { themeColor: "#fbfaf7" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${galmuri.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-deep font-sans text-ink print:bg-white">
        {children}
        <VisitAnalytics />
      </body>
    </html>
  );
}
