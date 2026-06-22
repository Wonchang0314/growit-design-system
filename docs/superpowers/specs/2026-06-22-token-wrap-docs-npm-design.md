# Growit DS — Semantic 토큰 래핑 + 문서 + npm 설정 (수직 슬라이스)

> 작성일: 2026-06-22
> 범위: Button 하나로 전체 파이프라인을 끝까지 검증한 뒤, 이후 컴포넌트에 동일 경로를 복제한다.

---

## 1. 목표

디자이너가 Notion/Figma에 정의한 토큰을 기준으로:

1. **Semantic 토큰 레이어**를 코드에 구축한다 (현재 Phase 2 블로커 해소).
2. **Button**을 Base UI 위에 래핑하고 semantic 토큰만 참조하도록 만든다.
3. **`docs/design.md`** (디자인 철학 + 토큰 정보)와 **`llms.txt`** (LLM 사용 가이드)를 작성한다.
4. **npm 배포 설정**을 완료한다 (실배포는 하지 않음, `npm pack`으로만 검증).

이 spec은 **Button 단일 컴포넌트의 수직 슬라이스**만 다룬다. 나머지 컴포넌트는 이 경로가 검증된 뒤 동일하게 복제한다 (별도 spec/plan).

---

## 2. 확정된 결정

| 항목 | 결정 | 근거 |
| --- | --- | --- |
| 스타일 엔진 | **vanilla-extract 유지** | 토큰 3레이어 + props-enum + Base UI 래핑 아키텍처에 recipe/theme-contract API가 이미 최적. 교체(순수 CSS/Tailwind) 이득 < 잃는 것(타입 variant·scoping·구축된 토큰 레이어). consumer는 빌드타임 추출된 `style.css` 한 줄만 받음 (VE 런타임 의존 X). |
| Semantic 매핑 출처 | **Notion Foundation 표** | 디자이너가 표로 정의. Phase A에서 읽어 추출. |
| 다크모드 | **구조만 준비** | `createThemeContract` + `assignVars(:root, LIGHT)`. 다크는 나중에 셀렉터만 추가하면 됨 (breaking 없음). |
| 배포 | **설정만, 실배포 X** | package.json 메타·Changesets·CI까지 세팅. 검증은 `npm pack` + 샘플 앱 import. 실제 npm publish는 조직/토큰 준비 후 별도. |
| 첫 산출물 | **수직 슬라이스 (Button)** | 파이프라인 전체를 한 컴포넌트로 검증 후 복제. 위험 최소. |

### 미결 항목 (기본값으로 진행)

- `llms.txt` 파일명 사용 (관례). 사용자가 원하면 `llm.txt`로 변경.
- LICENSE = MIT.
- 커밋 author = `wonchang0314` / `wonchang0314@users.noreply.github.com` (현재 로컬 설정 유지).

---

## 3. 아키텍처

토큰 레이어는 기존 규칙을 그대로 따른다:

```
Primitive  →  Semantic  →  Component
foundation    semantic      Button.css.ts
.css.ts       .css.ts       (semantic만 참조)
```

- **Primitive** (`src/styles/foundation.css.ts`): 변경 없음. Tailwind oklch palette + space/radius/typography.
- **Semantic** (`src/styles/semantic.css.ts`): 신규. contract 기반, 다크 준비.
- **Component** (`src/components/Button/Button.css.ts`): primitive 직접 참조 전부 제거 → semantic 참조.

---

## 4. Phase A — Semantic 토큰 레이어

**파일:** `src/styles/semantic.css.ts` (신규)

### A.1 매핑 추출
- Notion Foundation 표를 읽어 `property.variant.state → primitive` 매핑을 추출한다.
  - (Notion MCP는 `/reload-plugins` 후 사용 가능)
- 이 슬라이스에서는 **Button이 요구하는 토큰만** 정의한다:
  - `bg.{primary|neutral|secondary}.{default|hover|active|disabled}`
  - `text.{primary|neutral}.{default|disabled}`
  - `border.{neutral}.{default}`
  - (실제 키 구조는 Notion 정의에 맞춤. 위는 최소 예시.)
- 전체 semantic 세트는 후속 컴포넌트에서 확장.

### A.2 구조 (다크 준비)
```ts
import { createThemeContract, assignVars } from '@vanilla-extract/css';
import { globalStyle } from '@vanilla-extract/css';
import { vars as foundation } from './foundation.css';

// 1) shape (값 없음, null)
export const semantic = createThemeContract({
  bg: { primary: { default: null, hover: null, active: null, disabled: null }, /* ... */ },
  text: { /* ... */ },
  border: { /* ... */ },
});

// 2) light 매핑 (foundation 참조)
const LIGHT = {
  bg: { primary: { default: foundation.color.blue[600], /* ... */ } },
  /* ... */
};

// 3) :root에 할당
globalStyle(':root', { vars: assignVars(semantic, LIGHT) });

// 4) 나중에 다크: globalStyle('[data-theme=dark]', { vars: assignVars(semantic, DARK) });
```

### A.3 export
- `src/index.ts`에서 `semantic` export 추가.

### 검증
- `pnpm typecheck` 통과.
- Storybook에서 semantic 토큰을 쓰는 임시 미리보기로 :root 변수 적용 확인.

---

## 5. Phase B — Button을 Base UI 위에 래핑

### B.1 의존성
- `@base-ui-components/react` (최신 v1.x) 설치.

### B.2 `Button.tsx`
- Base UI `Button`을 래핑 (render-as, disabled-focus, a11y는 Base UI에 위임).
- recipe + props **enum** 유지 (`variant` / `size` / `fullWidth`). 자유 입력 금지.
- `forwardRef`, `className` 병합 패턴 유지.

### B.3 `Button.css.ts`
- **primitive 직접 참조 전부 제거** (`vars.color.blue[600]` → `semantic.bg.primary.default` 등).
- 이로써 CLAUDE.md의 "컴포넌트는 Semantic만 참조" 규칙을 코드가 강제.

### B.4 `Button.stories.tsx`
- 모든 variant × size × state(hover/active/disabled) 커버.

### 검증
- `pnpm typecheck` + `pnpm build-storybook` 통과.
- Storybook에서 Button 시각 확인 (디자인과 동일한지).

---

## 6. Phase C — 문서

### C.1 `docs/design.md` (KO)
기존 docs 톤과 일치. 포함:
- 토큰 3레이어 철학 (primitive/semantic/component).
- "Semantic만 참조" 규칙과 이유.
- Base UI 위 확장 (a11y/키보드 위임) 원칙.
- "props 모두 enum" 규칙.
- 네이밍 구조 `system.category.property.variant.state`.
- 토큰 레퍼런스 표 (이 슬라이스에서 정의된 semantic 토큰).

### C.2 `llms.txt` (루트)
사용자가 붙여준 Base UI `llms.txt` 스타일. 포함:
- 패키지 개요·설치 (`@growit/design-system`).
- `import { Button } from '@growit/design-system'` + `import '@growit/design-system/styles.css'`.
- 토큰 사용법 (`semantic` export).
- Button API: props enum 값 전체.
- 조합 패턴.

---

## 7. Phase D — npm 배포 설정 (실배포 X)

### D.1 `package.json` 정비
- `keywords`, `author`, `license: "MIT"`, `repository`, `homepage`, `bugs`.
- `publishConfig.access: "public"`.
- `engines.node`.
- `@base-ui-components/react`를 **`dependencies`**에 추가 + vite `external` 처리 (번들에 포함 안 됨, consumer가 transitive로 받음).
- React 버전 정책 확인 (현재 peer 18 — 19 허용 여부는 별도 결정, 이 슬라이스는 18 유지).

### D.2 부속 파일
- `README.md` (설치·사용·토큰 예시).
- `LICENSE` (MIT).

### D.3 릴리스 파이프라인 (게이트)
- Changesets 초기화.
- GitHub Action release 워크플로우 추가하되 **수동 트리거 / 자동 publish 비활성** (실배포 준비 전).

### D.4 검증 (registry publish 없이)
- `pnpm build` → `dist/` 산출물 확인: `index.js`(ESM) / `index.cjs`(CJS) / `index.d.ts`(types) / `style.css`.
- `npm pack` → tarball 내용 검사 (`dist` + README + LICENSE만 포함).
- 임시 Vite 앱에서 tarball install → Button import → `styles.css` 적용 동작 확인.

### 선택/연기
- 컴포넌트에서 primitive 직접 참조를 막는 ESLint 규칙 (이 슬라이스에서는 연기).

---

## 8. 실행 순서

**A → B → C → D 엄격 순차** (수직 슬라이스). 각 Phase 검증 통과 후 다음으로.

후속 컴포넌트(Input/Checkbox/…)는 이 경로를 그대로 복제하며, 그때 semantic 토큰 세트를 확장한다 (별도 spec).

---

## 9. 완료 기준 (Definition of Done)

- [ ] `semantic.css.ts` 존재, `index.ts`에서 export, typecheck 통과.
- [ ] Button이 Base UI 위에 래핑되고 primitive 직접 참조 0건.
- [ ] Button stories 모든 variant×state 커버, Storybook 빌드 통과.
- [ ] `docs/design.md`, `llms.txt` 작성.
- [ ] `package.json` 메타 완비, `pnpm build` 산출물 4종 정상, `npm pack` tarball 검증, 샘플 앱 import 동작.
- [ ] `docs/progress.md` 갱신 (Phase 2 블로커 해제, Button semantic 적용 완료 반영).
