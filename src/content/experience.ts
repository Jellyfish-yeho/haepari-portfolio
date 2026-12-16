import type { Experience } from "@/types/content";

export const experience: Experience = {
  company: {
    name: "바디프랜드",
    role: "프론트엔드 개발",
    period: "2021.11 ~ 2026.11",
    summary:
      "렌탈 전자계약, B2C 온라인몰, 법무, 안전보건 등 사내외 서비스 개발/운영. 프론트엔드 2명 체제에서 법무관리, 전자계약 리뉴얼 주 담당.",
  },
  projects: [
    {
      id: "platform",
      title: "Next.js 공통 기반 설계",
      foundation: true,
      description: "법무관리, 전자계약 리뉴얼, 안전보건에 쓰인 공통 기반",
      stack: ["Next.js (Pages Router)", "Redux-Saga", "GitHub Actions", "Docker", "Nginx"],
      scope:
        "Pages Router, Redux-Saga 구조와 공통 통신 계층, 고차 함수 기반 SSR 인증, GitHub Actions/Docker/Nginx 무중단 배포",
      highlight: { title: "동시에 발생한 토큰 재발급을 1회로 묶기", caseSlug: "token-refresh" },
    },
    {
      id: "econtract",
      title: "전자계약 시스템",
      period: "2022.08 ~ 2026.11",
      description: "전국 160여 개 매장 상담원이 견적부터 계약까지 진행하는 구매/렌탈 판매 시스템",
      team: "FE 1 (주 담당, 리뉴얼 초기 구축 때 다른 FE 일부 지원) / BE 1 / 기획 1",
      stack: ["JSP 운영 → Next.js 리뉴얼(2025.05~)", "Redux-Saga", "React Hook Form"],
      scope:
        "견적, 금융 심사(외부 심사/본인인증 API), PG 결제/취소(앱 웹뷰에서 네이티브 브릿지로 결제 앱 연동), 캔버스 서명 계약서 PDF, 상품/가격정책 관리자 화면",
      highlight: { title: "옵션 조합별 렌탈 견적 실시간 비교", caseSlug: "rental-pricing" },
    },
    {
      id: "legal",
      title: "법무관리 시스템 웹 전환",
      period: "2024.08 ~ 2026.11",
      description: "사내 C# 프로그램으로 처리하던 법무 업무를 웹으로 옮긴 프로젝트",
      team: "FE 1 (주 담당, 초기 구축 때 다른 FE 일부 지원) / BE 1 / 기획자 없이 진행",
      stack: ["Next.js", "AG Grid", "Redux-Saga"],
      scope:
        "기존 C# 프로그램 분석으로 전환 범위 정의, 화면 개발 전반, 승인 유형별 등록 모달, 법무 문서 템플릿 Word 다운로드",
      highlight: { title: "설정 기반 공통 그리드 설계", caseSlug: "config-grid" },
    },
    {
      id: "ehs",
      title: "안전보건 시스템",
      period: "2026.04 ~ 2026.11",
      team: "FE 2 (담당 약 60%) / BE 2 / 기획 1",
      stack: ["Next.js", "MUI X Charts", "Docker"],
      scope: "건강검진 입력/판정 폼, 엑셀 일괄 등록 행 단위 검증, 부서별 사고 현황 대시보드, SSR 권한 처리",
    },
    {
      id: "mall",
      title: "B2C 공식 온라인몰(E-Commerce) 일부 참여",
      period: "2022.11 ~ 2026.08",
      stack: ["JSP", "JavaScript", "GA4", "GTM"],
      scope:
        "인터랙션이 필요한 상품상세 일부, 통합 관리자(구독 결제 스케줄/회차별 취소, 송장, 쿠폰/배너), GA4/GTM 전자상거래 태깅",
      points: ["태깅 함수를 공통 모듈로 분리해 Next.js 프로젝트에서도 재사용했습니다."],
    },
  ],
  collaboration: [
    "GitHub 코드 리뷰, Jira 일정 관리, Confluence 문서화",
    "자재관리 프로젝트에서 앱, 백엔드, 현업 담당자 회의 주관 및 요구사항 정리",
  ],
  otherProjects: [
    { title: "고객센터 포털", stack: "Next.js", description: "고객용 FAQ, VOC 접수, 통합검색, GA4 로깅" },
    { title: "전자근로계약", stack: "Canvas", description: "18종 직군별 계약 템플릿, 고해상도 대응 서명 패드" },
    { title: "그 외 사내 시스템", description: "품질관리, 자재관리 QR, R&D 과제관리 등 사내 시스템 개발/운영" },
  ],
  previous: [
    {
      name: "씨아이즈㈜",
      role: "해외영업, 영업지원",
      period: "2018.01 ~ 2020.10",
      items: [
        "20여 개국 100여 개 해외 거래처 관리, 유럽/미주 해외 전시회 연 2~3회 출품 및 현장 영업",
        "수출 출고(월 20~30건), 인보이스, 재고 관리, 정부 수출 지원사업 신청/관리",
      ],
    },
  ],
  education: [
    "서울여자대학교 영어영문학과 졸업 (교육심리학 부전공)",
    "에이콘아카데미 웹 기반 프론트엔드 개발자 양성과정 수료 (2021.04 ~ 2021.09)",
    "정보처리기사 (2023.09)",
  ],
};
