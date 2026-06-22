# Progress

디자인 시스템 구축·배포까지의 단계별 진행 상황 추적 문서.

> 범례: ✅ 완료 · 🟡 진행 중 · ⬜ 예정 · ⚠️ 블로커

---

## Update (2026-06-22) — Button 수직 슬라이스

- ✅ **Phase 2 블로커 해소** — Notion Foundation 기준 Semantic 토큰 33개 + 임시 state 토큰 정의 (`src/styles/semantic.css.ts`). Dark=기본(`:root`), Light=`[data-theme="light"]`.
- ✅ `docs/semantic-token-map.md` — primitive→semantic 매핑 단일 출처.
- ✅ Button → `@base-ui/react` 위 래핑, semantic 토큰만 참조 (primitive 색상 0건). variant: primary(brand)/secondary.
- ✅ `docs/design.md`, `llms.txt` 작성.
- ✅ npm 설정: package.json 메타, README, MIT LICENSE, Changesets, 게이트 release 워크플로우.
- ✅ 검증: typecheck/build/build-storybook 통과, dist 4종 정상, `npm pack` tarball 클린(dist+README+LICENSE), base-ui external.
- ⬜ 남음: 디자이너 state 토큰 확정 후 임시 토큰 교체, Figma와 props 구조 대조, 외부 샘플앱 install 테스트, 실제 npm publish.

---

## Phase 1. Foundation (Primitive Tokens)

- ✅ Vite library mode + vanilla-extract + Storybook 부트스트랩
- ✅ `src/styles/foundation.css.ts` — Primitive 컬러(Tailwind oklch palette 28종 × 50~950 + black/white)
- ✅ Typography 토큰 (display / title / heading / body / label / caption)
- ✅ Space 토큰 (0 ~ 1000)
- ✅ Radius 토큰 (50 ~ 1600 + full)
- ✅ `typography()` 헬퍼 (4개 폰트 속성 spread)
- ✅ CLAUDE.md, docs/token.md, docs/color.md 작성
- ⬜ Figma Variables 동기화 (Notion → Figma → MCP/REST API)
  - 현재는 Notion ↔ 코드 수기 동기화 상태
  - Figma MCP write 연결 또는 W3C Design Tokens JSON 임포트 방식 결정 필요

---

## Phase 2. Semantic Tokens

> ⚠️ **블로커**: Primitive ↔ Semantic 매핑 스펙 미정. 디자이너 정의 후 진행.

- ⬜ Semantic 토큰 매핑 스펙 확정 (Notion에 정의 필요)
  - 필요한 정의:
    - `bg.{primary|secondary|neutral|surface|inverse|strong|subtle|danger|warning|success|info}.{default|hover|active|disabled}`
    - `text.{primary|secondary|neutral|inverse|strong|subtle|danger|warning|success|info}.{default|hover|active|disabled}`
    - `border.{primary|secondary|neutral|strong|subtle|danger|warning|success|info}.{default|hover|active|disabled}`
    - `icon.{primary|secondary|neutral|inverse|strong|subtle|danger|warning|success|info}.{default|hover|active|disabled}`
  - 각 토큰이 어떤 primitive(예: `blue.600`)를 참조할지 결정 필요
  - 다크모드 지원 여부 결정 (지원 시 `createTheme` 패턴으로 light/dark 분기)
- ⬜ `src/styles/semantic.css.ts` 작성
- ⬜ Button.css.ts → semantic 토큰 참조로 교체 (현재 primitive 직접 참조 중)
- ⬜ Storybook에 Semantic 컬러 카탈로그 페이지 추가

---

## Phase 3. Component Implementation

> Base UI를 베이스로 확장. 모든 컴포넌트는 semantic 토큰만 참조.

### 3.1 의존성 / 베이스 셋업
- ⬜ `@base-ui-components/react` 의존성 추가
- ⬜ Storybook에 Base UI Provider 셋업 (필요 시)

### 3.2 Foundation 컴포넌트 (P0)
- 🟡 Button (구조 존재, semantic 토큰 적용 대기)
- ⬜ Icon
- ⬜ Typography (Text / Heading)
- ⬜ Box / Stack / Inline (레이아웃 primitive)

### 3.3 Form 컴포넌트 (P1)
- ⬜ Input
- ⬜ Textarea
- ⬜ Select
- ⬜ Checkbox
- ⬜ Radio
- ⬜ Switch
- ⬜ Field (label + control + error 조합)

### 3.4 Feedback / Overlay (P1)
- ⬜ Tooltip
- ⬜ Toast
- ⬜ Dialog / Modal
- ⬜ Popover
- ⬜ Drawer
- ⬜ AlertDialog

### 3.5 Navigation (P2)
- ⬜ Tabs
- ⬜ Menu / DropdownMenu
- ⬜ Breadcrumb
- ⬜ Pagination

### 3.6 Data display (P2)
- ⬜ Badge
- ⬜ Avatar
- ⬜ Tag / Chip
- ⬜ Card
- ⬜ Table

### 3.7 컴포넌트별 체크리스트 (각 컴포넌트마다)
- ⬜ `[Name].tsx` (Base UI 확장 + slot 구조)
- ⬜ `[Name].css.ts` (vanilla-extract recipe, semantic 토큰만 사용)
- ⬜ `[Name].stories.tsx` (모든 variant × state 커버)
- ⬜ Props enum 명시 (자유 입력 금지)
- ⬜ Figma 컴포넌트와 props 동일 구조 검증

---

## Phase 4. Quality / Tooling

- ⬜ ESLint + Prettier 설정
- ⬜ vanilla-extract 토큰 사용 lint rule (primitive 직접 참조 차단 — `@vanilla-extract/eslint-plugin` 또는 custom rule)
- ⬜ Visual Regression 테스트 (Chromatic 또는 Playwright snapshot)
- ⬜ CI: typecheck + build + storybook build 자동화 (GitHub Actions)
- ⬜ Changesets 도입 (semver 자동 관리)

---

## Phase 5. NPM 배포

### 5.1 패키지 메타 정비
- ⬜ `package.json` 정비
  - `name`: `@growit/design-system` (조직 scope 확정 — `@growit` 등록 여부 확인 필요)
  - `version`: `0.1.0` 시작
  - `description`, `keywords`, `author`, `license`, `repository`, `homepage`, `bugs` 채우기
  - `publishConfig.access: "public"` 추가 (scoped + 공개 배포 시 필수)
  - `engines.node` 명시
  - `peerDependencies` 정확화 (현재 react 18, react-dom 18 — 19도 허용할지 결정)
- ⬜ `README.md` 작성 (설치·사용법·토큰 사용 예시)
- ⬜ `LICENSE` 파일 추가
- ⬜ `.npmignore` 또는 `files` 필드 검증 (`dist/`, `README.md`, `LICENSE`만 포함되도록)

### 5.2 빌드 산출물 검증
- ⬜ `dist/index.js` (ESM), `dist/index.cjs` (CJS), `dist/index.d.ts` (types) 모두 정상 생성 확인
- ⬜ `dist/style.css` 외부에서 import 가능한지 확인 (`import '@growit/design-system/styles.css'`)
- ⬜ `peerDependencies`가 번들에 포함되지 않았는지 확인 (vite externals)
- ⬜ tree-shaking 검증 (사이드이펙트 안 타는 export 확인)

### 5.3 NPM 조직 / 토큰
- ⬜ NPM 조직 `@growit` 생성 또는 권한 확보
- ⬜ NPM 2FA 설정
- ⬜ NPM 자동 배포용 토큰 발급 → GitHub Actions secrets 등록

### 5.4 배포 파이프라인
- ⬜ Changesets로 release 워크플로우 구성
  - PR에 `.changeset/*.md` 추가 → main merge 시 자동 PR 생성 → merge 시 `npm publish`
- ⬜ `pnpm publish --access public` 수동 실행으로 첫 배포 (`0.1.0`) 검증
- ⬜ 외부 샘플 앱(Next.js / Vite)에서 install → 컴포넌트 import → 스타일 적용 동작 확인

### 5.5 배포 후
- ⬜ Storybook GitHub Pages 또는 Vercel 호스팅 (사용자 카탈로그 페이지)
- ⬜ 버전별 Changelog 자동 생성
- ⬜ 사용처 마이그레이션 가이드 (semantic 토큰 변경 등 breaking change 시)

---

## Open Decisions (해결 필요)

| 항목 | 결정 필요 사항 | 영향 |
| --- | --- | --- |
| Semantic 토큰 매핑 | 각 variant·state가 참조할 primitive 확정 | Phase 2 전체 차단 |
| 다크모드 | 지원 여부 / `createTheme` 분기 구조 | Semantic 토큰 구조 |
| Figma 동기화 방식 | MCP write / REST API / JSON 임포트 / 수기 | 토큰 운영 방식 |
| NPM 조직 scope | `@growit` 등록 가능 여부 | 패키지 이름 |
| React 버전 정책 | React 19 지원 포함 여부 | peerDependencies |
| Visual Regression | Chromatic vs Playwright snapshot vs 미도입 | CI 비용·도입 시점 |
