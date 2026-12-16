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
  contactBody: string;
  sendEmail: string;
  analyticsNotice: string;
  experienceTitle: string;
  team: string;
  stack: string;
  scope: string;
  foundation: string;
  collaboration: { label: string; title: string };
  otherProjects: { label: string; title: string };
  previous: { label: string; title: string };
  education: { label: string; title: string };
  skillsSection: { label: string; title: string };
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
    contactBody: "이력서를 PDF로 받아 보거나, 이메일로 바로 연락 주세요.",
    sendEmail: "이메일 보내기",
    analyticsNotice: "방문 통계를 위해 Vercel Web Analytics를 사용합니다.",
    experienceTitle: "경력과 기술",
    team: "팀",
    stack: "스택",
    scope: "담당 범위",
    foundation: "공통 기반",
    collaboration: { label: "협업", title: "함께 일한 방식" },
    otherProjects: { label: "기타 프로젝트", title: "그 밖에 만든 것" },
    previous: { label: "이전 경력", title: "개발 전에 한 일" },
    education: { label: "학력, 교육, 자격", title: "배운 곳" },
    skillsSection: { label: "기술", title: "기술별로 어디에 썼나" },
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
    contactBody: "Get my résumé as a PDF (in Korean), or email me directly.",
    sendEmail: "Send email",
    analyticsNotice: "This site uses Vercel Web Analytics for visit statistics.",
    experienceTitle: "Experience and skills",
    team: "Team",
    stack: "Stack",
    scope: "My scope",
    foundation: "Foundation",
    collaboration: { label: "Collaboration", title: "How I work with others" },
    otherProjects: { label: "Other projects", title: "Other things I built" },
    previous: { label: "Previous career", title: "Before development" },
    education: { label: "Education and certification", title: "Where I learned" },
    skillsSection: { label: "Skills", title: "Where I used each skill" },
    skillGroups: { core: "Core", tools: "Main tools" },
  },
};
