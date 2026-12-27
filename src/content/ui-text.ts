export type Locale = "ko" | "en";

export type UiText = {
  skipLink: string;
  navLabel: string;
  nav: { cases: string; experience: string; pdf: string };
  langSwitch: { text: string; label: string; lang: Locale };
  heroLabel: string;
  seaLabel: string;
  seaPause: string;
  seaPlay: string;
  ctaCases: string;
  ctaPdf: string;
  intro: string;
  email: string;
  pdfResume: string;
  cases: string;
  readCase: string;
  koreanMark: string;
  ways: string;
  experience: string;
  experienceMore: string;
  skills: string;
  contactTitle: string;
  sendEmail: string;
  analyticsNotice: string;
  experienceTitle: string;
  team: string;
  stack: string;
  scope: string;
  foundation: string;
  collaboration: string;
  otherProjects: string;
  previous: string;
  education: string;
  skillsSection: string;
  skillGroups: { core: string; tools: string };
};

export const uiText: Record<Locale, UiText> = {
  ko: {
    skipLink: "본문 바로가기",
    navLabel: "주요 메뉴",
    nav: { cases: "기술 사례", experience: "경력", pdf: "PDF" },
    langSwitch: { text: "EN", label: "English", lang: "en" },
    heroLabel: "소개",
    seaLabel:
      "바닷속을 떠다니는 작은 도트 해파리. 바다를 클릭하면 물보라가 일거나, 먹이 물고기가 나오거나, 해파리가 다가오거나, 드물게 아기 해파리가 태어납니다.",
    seaPause: "바다 움직임 멈추기",
    seaPlay: "바다 움직임 다시 시작",
    ctaCases: "기술 사례 보기",
    ctaPdf: "PDF 이력서",
    intro: "소개",
    email: "이메일",
    pdfResume: "PDF 이력서",
    cases: "기술 사례",
    readCase: "사례 읽기",
    koreanMark: "",
    ways: "일하는 방식",
    experience: "경력",
    experienceMore: "경력과 기술 자세히 보기",
    skills: "기술",
    contactTitle: "함께 일할 팀을 찾고 있습니다",
    sendEmail: "이메일 보내기",
    analyticsNotice: "방문 통계를 위해 Vercel Web Analytics를 사용합니다.",
    experienceTitle: "경력과 기술",
    team: "팀",
    stack: "스택",
    scope: "담당 범위",
    foundation: "공통 기반",
    collaboration: "협업",
    otherProjects: "기타 프로젝트",
    previous: "이전 경력",
    education: "학력, 교육, 자격",
    skillsSection: "기술",
    skillGroups: { core: "핵심", tools: "주로 쓴 도구" },
  },
  en: {
    skipLink: "Skip to content",
    navLabel: "Main menu",
    nav: { cases: "Case studies", experience: "Experience", pdf: "PDF (Korean)" },
    langSwitch: { text: "한국어", label: "한국어", lang: "ko" },
    heroLabel: "Introduction",
    seaLabel:
      "A small pixel jellyfish drifting in the sea. Click the sea and one of these happens: a splash, a fish for the jellyfish to eat, the jellyfish swims over, or, rarely, a baby jellyfish hatches.",
    seaPause: "Pause sea animation",
    seaPlay: "Resume sea animation",
    ctaCases: "Case studies",
    ctaPdf: "PDF résumé (Korean)",
    intro: "About",
    email: "Email",
    pdfResume: "PDF résumé (Korean)",
    cases: "Case studies",
    readCase: "Read case",
    koreanMark: "(Korean)",
    ways: "How I work",
    experience: "Experience",
    experienceMore: "See full experience and skills",
    skills: "Skills",
    contactTitle: "Looking for a team to work with",
    sendEmail: "Send email",
    analyticsNotice: "This site uses Vercel Web Analytics for visit statistics.",
    experienceTitle: "Experience and skills",
    team: "Team",
    stack: "Stack",
    scope: "My scope",
    foundation: "Foundation",
    collaboration: "Collaboration",
    otherProjects: "Other projects",
    previous: "Previous career",
    education: "Education and certification",
    skillsSection: "Skills",
    skillGroups: { core: "Core", tools: "Main tools" },
  },
};
