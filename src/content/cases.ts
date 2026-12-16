import type { CaseMeta } from "@/types/content";

export const cases: CaseMeta[] = [
  {
    slug: "token-refresh",
    title: "동시에 발생한 토큰 재발급을 1회로 묶기",
    summary:
      "여러 요청이 동시에 인증 만료 응답을 받으면 재발급 요청이 중복으로 나가 사용 중 로그아웃되던 문제를, 진행 중인 재발급 하나를 공유하고 기다리던 요청을 새 토큰으로 재시도하는 방식으로 해결했습니다.",
    project: "platform",
    stack: ["Next.js (Pages Router)", "Redux-Saga"],
  },
  {
    slug: "config-grid",
    title: "설정 기반 공통 그리드 설계",
    summary:
      "약 20개 화면이 저마다 쓰는 컬럼 20여 개짜리 표를, 컬럼 정의는 설정 객체로 분리하고 화면별 특수 동작만 함수로 받는 공통 그리드로 묶었습니다.",
    project: "legal",
    period: "2024.08 ~ 2026.11",
    role: "FE 1 (주 담당)",
    stack: ["Next.js", "AG Grid", "Redux-Saga"],
  },
  {
    slug: "rental-pricing",
    title: "옵션 조합별 렌탈 견적 실시간 비교",
    summary:
      "상담원이 직접 계산해 안내하던 렌탈 견적을, 기간, 선납금, 할인 등 옵션을 바꾸면 달라진 월 렌탈료가 바로 나타나는 견적 비교 화면으로 만들었습니다.",
    project: "econtract",
    period: "2025.05 ~ 2026.11",
    role: "FE 1 (주 담당)",
    stack: ["Next.js", "Redux-Saga", "React Hook Form"],
  },
];
