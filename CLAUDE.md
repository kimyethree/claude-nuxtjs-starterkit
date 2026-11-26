# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Nuxt 4 + TypeScript(strict) + Tailwind CSS 4 스타터킷. 한국어 프로젝트이며 `lang=ko`, 주석과 문서는 한국어로 작성한다. Node 22 이상, npm 10 이상이 필요하다(`.nvmrc` 참고).

## 명령어

```bash
npm run dev         # 개발 서버 (http://localhost:3000)
npm run build       # 프로덕션 빌드
npm run preview     # 빌드 결과 미리보기
npm run generate    # 정적 사이트 생성
npm run lint        # ESLint (lint:fix로 자동 수정)
npm run format      # Prettier 포맷팅
npm run typecheck   # nuxt typecheck (vue-tsc)
```

- 테스트 프레임워크(Vitest, Playwright 등)는 설치되어 있지 않아 단일 테스트 실행 명령이 없다. 동작 확인은 dev 서버 + Playwright MCP 브라우저 도구로 한다.
- `npm run lint`는 `.nuxt/eslint.config.mjs`에 의존하므로 `.nuxt`가 없으면 먼저 `npx nuxt prepare`(postinstall에서도 실행됨)를 실행한다.

## 아키텍처

Nuxt 4의 `app/` 디렉터리 구조를 사용한다(소스 루트가 프로젝트 루트가 아니라 `app/`).

- `app/app.vue` → `NuxtLayout` → `NuxtPage` 순으로 렌더링한다. 공통 크롬(헤더/푸터)은 `app/layouts/default.vue`에 있다.
- 컴포넌트, composable, `ref`/`watch`/`useFetch`/`useHead` 등은 Nuxt 자동 import를 사용하므로 명시적 import가 없는 것이 정상이다.
- `app/composables/useCounter.ts`는 `useState('counter')`로 상태를 만든다. 키가 전역 공유라서 `initialValue`는 최초 호출 시에만 반영된다.
- `app/pages/index.vue`는 `useFetch('/api/health')`로 `server/api/health.get.ts`(Nitro 핸들러, `defineEventHandler` 자동 import)를 호출한다. 서버 API 파일명은 `이름.메서드.ts` 규칙이다.
- 스타일: `app/assets/css/main.css`에서 `@import 'tailwindcss'`와 `@theme` 블록(brand 색상, `--font-sans`)을 정의한다. Tailwind는 Nuxt 모듈이 아니라 `nuxt.config.ts`의 `vite.plugins`에 `@tailwindcss/vite`로 연결되어 있다.
- 환경 변수: `.env.example`에 `NUXT_PUBLIC_SITE_NAME`이 있으나 `nuxt.config.ts`에 `runtimeConfig`가 정의되어 있지 않아 현재 사용되지 않는다.
- Pretendard는 `--font-sans`에 이름만 지정되어 있고 로드 코드가 없어 시스템 폰트로 대체된다.

## 코드 스타일

- Prettier: `semi: false`, `singleQuote: true`, `tabWidth: 2`, `printWidth: 200`, `trailingComma: all`. `.editorconfig`는 LF, 공백 2칸.
- ESLint는 `@nuxt/eslint` flat config에 `eslint-config-prettier`를 합친 구성이며 `vue/multi-word-component-names`는 꺼져 있다.
- TypeScript에서 `any`는 쓰지 않는다.
- 이 프로젝트는 git 저장소가 아니다.
