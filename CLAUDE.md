# Growit Design System

React 기반 디자인 시스템. 디자이너·개발자·PM·AI가 동일한 인터페이스(토큰·props)로 UI를 이해하고 생성하는 것을 목표로 합니다. 이 시스템은 아이디어를 빠르게 구현하기 위한 **공통 실행 규칙(Shared Execution Rules)** 역할을 합니다.

---

## Stack

- **빌드**: Vite (library mode) — `dist/index.js`, `dist/index.cjs`, `dist/style.css` 출력
- **스타일**: vanilla-extract (zero-runtime CSS-in-TS, 빌드 타임에 정적 CSS 추출)
- **컴포넌트 베이스**: [Base UI](https://base-ui.com/) (예정 — 접근성·인터랙션 구조 제공)
- **카탈로그**: Storybook 8
- **타입체크**: TypeScript 5

---

## Architecture

### 토큰 레이어

토큰은 두 단계로 정의되며, 컴포넌트는 **항상 Semantic만 참조**합니다.

```
Primitive  →  Semantic  →  Component
(실제 값)     (의미·역할)    (사용처)
```

| 레이어 | 위치 | 역할 |
| --- | --- | --- |
| **Primitive** | `src/styles/foundation.css.ts` | 실제 색상·크기 값. Tailwind palette(oklch), space, radius, typography. |
| **Semantic** | `src/styles/semantic.css.ts` *(작성 예정)* | `property.variant.state` 구조로 의미 부여. |
| **Component** | `src/components/*/[Name].css.ts` | semantic 토큰을 사용해 스타일 정의. |

### 파일 구조

```
src/
├── styles/
│   ├── foundation.css.ts    # Primitive tokens
│   ├── semantic.css.ts      # Semantic tokens (TBD)
│   └── typography.ts        # typography(token) 헬퍼
├── components/
│   └── Button/
│       ├── Button.tsx
│       ├── Button.css.ts    # vanilla-extract recipe
│       ├── Button.stories.tsx
│       └── index.ts
└── index.ts                 # 라이브러리 entry
```

---

## Commands

```sh
pnpm dev               # Storybook (port 6006)
pnpm build             # 라이브러리 빌드 (dist 생성)
pnpm typecheck         # tsc --noEmit
pnpm build-storybook   # Storybook 정적 빌드
```

---

## Documentation

- [docs/token.md](./docs/token.md) — 디자인 토큰 철학·네이밍 규칙·design principles
- [docs/color.md](./docs/color.md) — 컬러 시스템 스펙 (Primitive + Semantic)
- [docs/typography.md](./docs/typography.md) — 타이포그래피 스펙·사용 가이드
- [docs/spacing.md](./docs/spacing.md) — 스페이싱 스펙·사용 가이드
- [docs/radius.md](./docs/radius.md) — Radius 스펙·사용 가이드
- [docs/progress.md](./docs/progress.md) — 단계별 진행 상황·블로커·미결정 항목

---

## Rules

- **컴포넌트는 Semantic 토큰만 참조** — Primitive 직접 참조 금지 (`vars.color.blue[600]` ❌ → `vars.bg.primary.default` ✅)
- **스타일은 `.css.ts`에서 정의** — 인라인 `style={{}}` 금지 (사용자 입력 등 동적 값 한정 허용)
- **컴포넌트는 Base UI 위에 확장** — 접근성·키보드 인터랙션은 Base UI에 위임
- **Props는 모두 enum** — `variant="primary"` 같은 명시적 값. 자유 입력·서술형 정의 금지
- **네이밍 구조 `system.category.property.variant.state` 유지** — 축약어·순번·값 기반 네이밍 금지 (`btn` ❌, `button-01` ❌, `blue-500` ❌)
