import type { Skill } from "@/types/content";

export const skills: Skill[] = [
  {
    name: "JavaScript",
    group: "core",
    usages: [{ project: "mall", usage: "인터랙션이 필요한 상품상세 일부, GA4/GTM 전자상거래 태깅" }],
  },
  {
    name: "React",
    group: "core",
    usages: [{ project: "legal", usage: "화면 개발 전반 (Next.js)" }],
  },
  {
    name: "Next.js",
    group: "core",
    usages: [
      { project: "platform", usage: "Pages Router 구조, 고차 함수 기반 SSR 인증" },
      { project: "econtract", usage: "JSP로 운영하던 시스템을 2025.05부터 Next.js로 리뉴얼" },
      { project: "legal", usage: "사내 C# 프로그램을 웹으로 전환" },
      { project: "ehs", usage: "SSR 권한 처리" },
    ],
  },
  {
    name: "Redux-Saga",
    group: "tools",
    usages: [{ project: "platform", usage: "Redux-Saga 구조와 공통 통신 계층" }],
  },
  {
    name: "AG Grid",
    group: "tools",
    usages: [{ project: "legal", usage: "설정 기반 공통 그리드" }],
  },
  {
    name: "React Hook Form",
    group: "tools",
    usages: [{ project: "econtract", usage: "Next.js 리뉴얼의 기술 스택으로 사용" }],
  },
  {
    name: "MUI",
    group: "tools",
    usages: [{ project: "ehs", usage: "MUI X Charts로 부서별 사고 현황 대시보드" }],
  },
  {
    name: "GitHub Actions",
    group: "tools",
    usages: [{ project: "platform", usage: "GitHub Actions/Docker/Nginx 무중단 배포" }],
  },
  {
    name: "Docker",
    group: "tools",
    usages: [
      { project: "platform", usage: "GitHub Actions/Docker/Nginx 무중단 배포" },
      { project: "ehs", usage: "기술 스택으로 사용" },
    ],
  },
];
