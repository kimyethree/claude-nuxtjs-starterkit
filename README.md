# Nuxt 4 Starter Kit

웹 개발을 빠르게 시작할 수 있는 스타터 킷입니다.

## 기술 스택

| 구분 | 버전 |
| --- | --- |
| Nuxt | 4.x |
| TypeScript | 6.x (strict) |
| Tailwind CSS | 4.x (`@tailwindcss/vite`) |
| ESLint | `@nuxt/eslint` (flat config) |
| Prettier | 3.x |

## 요구사항

- Node.js 22 이상 (`.nvmrc` 참고)
- npm 10 이상

## 시작하기

```bash
npm install
npm run dev
```

개발 서버: http://localhost:3000

## 스크립트

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run generate` | 정적 사이트 생성 |
| `npm run lint` / `lint:fix` | ESLint 검사 / 자동 수정 |
| `npm run format` | Prettier 포맷팅 |
| `npm run typecheck` | 타입 검사 |

## 폴더 구조

```
app/
  assets/css/main.css   Tailwind 진입점 및 @theme 토큰
  components/           공통 컴포넌트 (AppHeader, AppFooter, BaseButton)
  composables/          공통 로직 (useCounter)
  layouts/default.vue   기본 레이아웃
  pages/                파일 기반 라우팅
  app.vue               앱 루트
server/api/             서버 API (health.get.ts)
public/                 정적 파일
nuxt.config.ts          Nuxt 설정
```

## 확장 가이드

- **테마 색상/폰트**: `app/assets/css/main.css`의 `@theme` 블록 수정
- **페이지 추가**: `app/pages/`에 `.vue` 파일 추가
- **API 추가**: `server/api/`에 `이름.메서드.ts` 파일 추가 (예: `users.post.ts`)
- **모듈 추가**: `npx nuxt module add <모듈명>`
- **환경 변수**: `.env.example`을 `.env`로 복사 후 사용
