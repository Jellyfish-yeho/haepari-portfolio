# haepari.dev

프론트엔드 개발자 최해리의 포트폴리오 사이트입니다. 경력과 기술 사례를 소개하고, 같은 내용을 이력서 PDF로 저장할 수 있습니다.

사이트: https://haepari.dev

## 화면

| 주소 | 내용 |
| --- | --- |
| `/`, `/en` | 홈 (한국어, 영어) |
| `/experience`, `/en/experience` | 경력과 기술 |
| `/cases` | 기술 사례 |
| `/print` | PDF로 저장하는 이력서 |

홈의 바다는 방문자의 현재 시각에 따라 색이 바뀝니다. 화면 밖으로 나가면 그리기를 멈추고, 움직임 줄이기 설정을 켠 방문자에게는 멈춘 장면을 보여 줍니다.

## 기술

Next.js (App Router) / React / TypeScript / Tailwind CSS / MDX / Vercel

## 폴더

| 위치 | 내용 |
| --- | --- |
| `src/app` | 화면 주소와 메타데이터 |
| `src/components` | 화면 조각. `sea`는 홈의 바다 |
| `src/content` | 이력서 데이터와 사례 본문. 문구는 여기만 고치면 됩니다 |
| `scripts` | 콘텐츠 검사와 테스트 |

## 실행

```bash
npm install
npm run dev
```

| 명령 | 하는 일 |
| --- | --- |
| `npm test` | 테스트 |
| `npm run check:release` | 공개 전 콘텐츠 검사 |
| `npm run build:release` | 콘텐츠 검사 후 빌드 |

## AI 도구 사용

설계, 구현, 검토에 Claude Code를 함께 썼습니다.
