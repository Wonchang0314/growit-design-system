# Semantic 토큰 래핑 + 문서 + npm 설정 (Button 수직 슬라이스) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Button 하나를 semantic 토큰 → Base UI 래핑 → 문서 → npm 설정까지 끝까지 통과시켜 전체 파이프라인을 검증한다.

**Architecture:** vanilla-extract 유지. `foundation.css.ts`(primitive) → `semantic.css.ts`(contract 기반, 다크 준비) → `Button.css.ts`(semantic만 참조). Button은 `@base-ui/react`의 Button 위에 래핑하고 a11y는 위임한다.

**Tech Stack:** Vite library mode, vanilla-extract (`@vanilla-extract/css` + `/recipes`), `@base-ui/react` v1.6, Storybook 8, TypeScript 5, Changesets.

## Global Constraints

- 컴포넌트는 **Semantic 토큰만 참조**. primitive 직접 참조(`vars.color.blue[600]`) 금지.
- 스타일은 `.css.ts`에서만 정의. 인라인 `style={{}}` 금지.
- Props는 모두 **enum**. 자유 입력 금지.
- 네이밍 구조 `system.category.property.variant.state` 유지. 축약어·순번·값 기반 금지.
- 컴포넌트는 **Base UI 위에 확장** (a11y·키보드 위임).
- 다크모드는 **구조만 준비** (`createThemeContract` + `assignVars`). 지금은 light만 채움.
- **repo에 단위테스트 러너 없음.** 검증 게이트 = `pnpm typecheck`, `pnpm build`, `pnpm build-storybook`, `npm pack`. 테스트 프레임워크 신규 도입 금지 (YAGNI, spec 범위 밖).
- npm **실배포 금지**. 검증은 `npm pack` + 샘플 앱 import까지만.
- 커밋 author = `wonchang0314` (로컬 설정 완료).
- 패키지: `@base-ui/react@^1.6.0`, import 경로 `@base-ui/react/button`.

---

## File Structure

| 파일 | 책임 | 작업 |
| --- | --- | --- |
| `docs/semantic-token-map.md` | Notion Foundation 표에서 추출한 primitive→semantic 매핑 (단일 출처) | Create (A1) |
| `src/styles/semantic.css.ts` | semantic 토큰 contract + light 매핑 + :root 할당 | Create (A2) |
| `src/index.ts` | `semantic` export 추가 | Modify (A2, D) |
| `package.json` | Base UI 의존성, 메타, publishConfig | Modify (B1, D1) |
| `vite.config.ts` | `@base-ui/react` external 처리 | Modify (B1) |
| `src/components/Button/Button.css.ts` | semantic 토큰만 참조하도록 교체 | Modify (B2) |
| `src/components/Button/Button.tsx` | Base UI Button 래핑 | Modify (B3) |
| `src/components/Button/Button.stories.tsx` | variant×size×state 커버 | Modify (B4) |
| `docs/design.md` | 디자인 철학 + 토큰 정보 | Create (C1) |
| `llms.txt` | LLM 사용 가이드 | Create (C2) |
| `README.md` | 설치·사용·토큰 예시 | Create (D2) |
| `LICENSE` | MIT | Create (D2) |
| `.changeset/config.json` | Changesets 설정 | Create (D3) |
| `.github/workflows/release.yml` | 릴리스 워크플로우 (게이트, 자동 publish 비활성) | Create (D3) |

---

## Task A1: Notion Foundation 표 → 매핑 문서 추출

**Files:**
- Create: `docs/semantic-token-map.md`

**Interfaces:**
- Produces: `docs/semantic-token-map.md` — 표로 된 `semantic 키 → primitive 참조 → light 값` 매핑. A2가 이 표를 코드로 옮긴다.

**전제:** Notion MCP는 인증 필요 상태. 실행자가 먼저 `/mcp`로 `plugin:Notion:notion` 인증해야 한다. 인증 불가 시 아래 폴백 사용.

- [ ] **Step 1: Notion MCP 인증 확인**

Run: `claude mcp list`
Expected: `plugin:Notion:notion ... ✔ Connected`. `Needs authentication`이면 `/mcp`로 인증 후 재실행.

- [ ] **Step 2: Foundation 페이지 읽기**

Notion MCP로 페이지 읽기: `https://www.notion.so/starofleee/Foundation-344bf989e885808da14feac0688da2c8`
semantic 토큰 매핑 표(`property.variant.state` → primitive)를 추출한다.

- [ ] **Step 3: 매핑 문서 작성**

`docs/semantic-token-map.md`에 Button이 요구하는 최소 토큰만 표로 기록한다. Notion에 공식 명칭이 있으면 그 명칭을 쓴다. **인증 불가 시 폴백** — 현재 `Button.css.ts`가 쓰는 primitive를 그대로 채택해 아래 표를 확정값으로 사용:

```markdown
| semantic 키 | primitive 참조 | light 값(oklch) |
| --- | --- | --- |
| bg.primary.default | color.blue[600] | oklch(54.6% 0.245 262.881) |
| bg.primary.hover | color.blue[700] | oklch(48.8% 0.243 264.376) |
| bg.primary.active | color.blue[800] | oklch(42.4% 0.199 265.638) |
| bg.surface.default | color.white | #fff |
| bg.surface.hover | color.gray[100] | oklch(96.7% 0.003 264.542) |
| text.inverse.default | color.white | #fff |
| text.primary.default | color.gray[900] | oklch(21% 0.034 264.665) |
| border.default.default | color.gray[200] | oklch(92.8% 0.006 264.531) |
```

- [ ] **Step 4: 커밋**

```bash
git add docs/semantic-token-map.md
git commit -m "docs: extract semantic token map for Button slice (Notion Foundation)"
```

---

## Task A2: semantic.css.ts 작성 (contract + light + :root)

**Files:**
- Create: `src/styles/semantic.css.ts`
- Modify: `src/index.ts`

**Interfaces:**
- Consumes: `docs/semantic-token-map.md` (A1, authoritative), `vars` from `src/styles/foundation.css.ts`.
- Produces:
  - `export const semantic` — 33개 Notion 토큰 contract. 형태: `semantic.bg.default`, `semantic.bg.surface.{primary|secondary}`, `semantic.bg.fill.brand.{primary|secondary}`, `semantic.bg.fill.{inverse|info|caution|critical|success|warning}`, `semantic.text.{primary|secondary|tertiary|critical|caution|info|success|warning}`, `semantic.border.{primary|secondary|tertiary|brand|success|warning}`, `semantic.icon.{primary|secondary|tertiary|inverse|critical|caution|success|warning}`.
  - `export const semanticState` — 임시 state contract: `semanticState.bg.fill.brand.{primaryHover|primaryActive}`, `semanticState.bg.surface.primaryHover`, `semanticState.text.onBrand`.
  - **Dark = 기본**(`:root`), Light = `[data-theme="light"]`.
  - B2가 두 export를 참조한다.

- [ ] **Step 1: semantic.css.ts 작성 (전체 코드)**

`src/styles/semantic.css.ts` — `docs/semantic-token-map.md`의 매핑을 그대로 옮긴 것. 전체를 아래로 작성:

```ts
import {
  createThemeContract,
  assignVars,
  globalStyle,
} from '@vanilla-extract/css';
import { vars } from './foundation.css';

// Notion Foundation 기준 semantic 토큰. element.role.prominence.
// 컴포넌트는 이 contract만 참조한다.
export const semantic = createThemeContract({
  bg: {
    default: null,
    surface: { primary: null, secondary: null },
    fill: {
      brand: { primary: null, secondary: null },
      inverse: null,
      info: null,
      caution: null,
      critical: null,
      success: null,
      warning: null,
    },
  },
  text: {
    primary: null,
    secondary: null,
    tertiary: null,
    critical: null,
    caution: null,
    info: null,
    success: null,
    warning: null,
  },
  border: {
    primary: null,
    secondary: null,
    tertiary: null,
    brand: null,
    success: null,
    warning: null,
  },
  icon: {
    primary: null,
    secondary: null,
    tertiary: null,
    inverse: null,
    critical: null,
    caution: null,
    success: null,
    warning: null,
  },
});

// PROVISIONAL: Notion에 state 토큰 미정의("개발자 협의 후 추가 예정").
// Button 인터랙션용 임시. 디자이너 협의 후 교체.
export const semanticState = createThemeContract({
  bg: {
    fill: { brand: { primaryHover: null, primaryActive: null } },
    surface: { primaryHover: null },
  },
  text: { onBrand: null },
});

const dark = {
  bg: {
    default: vars.color.zinc[950],
    surface: { primary: vars.color.neutral[900], secondary: vars.color.neutral[700] },
    fill: {
      brand: { primary: vars.color.lime[300], secondary: vars.color.lime[900] },
      inverse: vars.color.white,
      info: vars.color.blue[500],
      caution: vars.color.amber[500],
      critical: vars.color.red[500],
      success: vars.color.green[500],
      warning: vars.color.orange[500],
    },
  },
  text: {
    primary: vars.color.white,
    secondary: vars.color.zinc[400],
    tertiary: vars.color.neutral[500],
    critical: vars.color.red[400],
    caution: vars.color.orange[400],
    info: vars.color.blue[400],
    success: vars.color.green[400],
    warning: vars.color.orange[400],
  },
  border: {
    primary: vars.color.zinc[800],
    secondary: vars.color.neutral[600],
    tertiary: vars.color.neutral[900],
    brand: vars.color.lime[300],
    success: vars.color.green[500],
    warning: vars.color.orange[500],
  },
  icon: {
    primary: vars.color.white,
    secondary: vars.color.zinc[400],
    tertiary: vars.color.neutral[500],
    inverse: vars.color.zinc[950],
    critical: vars.color.red[500],
    caution: vars.color.amber[500],
    success: vars.color.green[400],
    warning: vars.color.orange[400],
  },
};

const light = {
  bg: {
    default: vars.color.zinc[50],
    surface: { primary: vars.color.white, secondary: vars.color.zinc[100] },
    fill: {
      brand: { primary: vars.color.lime[300], secondary: vars.color.lime[100] },
      inverse: vars.color.zinc[200],
      info: vars.color.blue[500],
      caution: vars.color.amber[500],
      critical: vars.color.red[500],
      success: vars.color.green[500],
      warning: vars.color.orange[500],
    },
  },
  text: {
    primary: vars.color.zinc[950],
    secondary: vars.color.zinc[500],
    tertiary: vars.color.zinc[400],
    critical: vars.color.red[600],
    caution: vars.color.orange[600],
    info: vars.color.blue[600],
    success: vars.color.green[600],
    warning: vars.color.orange[600],
  },
  border: {
    primary: vars.color.zinc[200],
    secondary: vars.color.zinc[300],
    tertiary: vars.color.neutral[100],
    brand: vars.color.lime[300],
    success: vars.color.green[600],
    warning: vars.color.orange[600],
  },
  icon: {
    primary: vars.color.zinc[950],
    secondary: vars.color.zinc[500],
    tertiary: vars.color.zinc[400],
    inverse: vars.color.zinc[950],
    critical: vars.color.red[500],
    caution: vars.color.amber[500],
    success: vars.color.green[600],
    warning: vars.color.orange[600],
  },
};

const darkState = {
  bg: {
    fill: { brand: { primaryHover: vars.color.lime[400], primaryActive: vars.color.lime[500] } },
    surface: { primaryHover: vars.color.neutral[800] },
  },
  text: { onBrand: vars.color.zinc[950] },
};

const lightState = {
  bg: {
    fill: { brand: { primaryHover: vars.color.lime[400], primaryActive: vars.color.lime[500] } },
    surface: { primaryHover: vars.color.zinc[100] },
  },
  text: { onBrand: vars.color.zinc[950] },
};

// Dark = 기본 모드
globalStyle(':root', {
  vars: {
    ...assignVars(semantic, dark),
    ...assignVars(semanticState, darkState),
  },
});

// Light = 보조 모드
globalStyle('[data-theme="light"]', {
  vars: {
    ...assignVars(semantic, light),
    ...assignVars(semanticState, lightState),
  },
});
```

- [ ] **Step 2: index.ts 에 export 추가**

`src/index.ts` 에 추가 (기존 export 유지):

```ts
export { semantic, semanticState } from './styles/semantic.css';
```

- [ ] **Step 3: 타입체크**

Run: `pnpm typecheck`
Expected: PASS (에러 0).

- [ ] **Step 4: 커밋**

```bash
git add src/styles/semantic.css.ts src/index.ts
git commit -m "feat: add semantic token layer (contract + light, dark-ready)"
```

---

## Task B1: Base UI 의존성 추가 + vite external

**Files:**
- Modify: `package.json`
- Modify: `vite.config.ts`

**Interfaces:**
- Produces: `@base-ui/react` 설치 + 빌드 시 external 처리(번들 제외).

- [ ] **Step 1: 설치**

Run: `pnpm add @base-ui/react@^1.6.0`
Expected: `dependencies`에 `@base-ui/react` 추가됨.

- [ ] **Step 2: vite external 확인/추가**

`vite.config.ts`의 `build.rollupOptions.external` 확인. react/react-dom 외에 `@base-ui/react`를 external에 추가. 패턴 예:

```ts
external: (id) =>
  id === 'react' ||
  id === 'react-dom' ||
  id.startsWith('react/') ||
  id.startsWith('react-dom/') ||
  id.startsWith('@base-ui/react'),
```

(기존 external 정의 형태에 맞춰 `@base-ui/react` 프리픽스만 포함시키면 됨.)

- [ ] **Step 3: 빌드로 external 검증**

Run: `pnpm build`
Expected: PASS. `dist/index.js`에 `@base-ui/react` 코드가 인라인되지 않고 `import ... from "@base-ui/react/button"` 형태로 남아있어야 함.

Run: `grep -c "@base-ui/react" dist/index.js`
Expected: 1 이상 (import 문으로 남음).

- [ ] **Step 4: 커밋**

```bash
git add package.json pnpm-lock.yaml vite.config.ts
git commit -m "build: add @base-ui/react dependency, mark external"
```

---

## Task B2: Button.css.ts → semantic 토큰으로 교체

**Files:**
- Modify: `src/components/Button/Button.css.ts`

**Interfaces:**
- Consumes: `semantic`, `semanticState` from `src/styles/semantic.css.ts` (A2), `typography` from `src/styles/typography`.
- Produces: `export const button` recipe. variants: `variant: primary|secondary` (ghost 제거), `size: sm|md|lg`, `fullWidth`.

- [ ] **Step 1: Button.css.ts 전면 교체**

`src/components/Button/Button.css.ts` 전체를 아래로 교체. 색상의 primitive 직접 참조 0건이어야 한다 (`vars`는 space/radius/font에만):

```ts
import { recipe } from '@vanilla-extract/recipes';
import { semantic, semanticState } from '../../styles/semantic.css';
import { vars } from '../../styles/foundation.css';
import { typography } from '../../styles/typography';

export const button = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background-color 0.15s ease, color 0.15s ease',
    selectors: {
      '&:disabled, &[data-disabled]': {
        cursor: 'not-allowed',
        opacity: 0.5,
      },
    },
  },
  variants: {
    variant: {
      // primary = brand fill (lime). 라임 배경 위 어두운 텍스트.
      primary: {
        backgroundColor: semantic.bg.fill.brand.primary,
        color: semanticState.text.onBrand,
        selectors: {
          '&:hover:not(:disabled):not([data-disabled])': {
            backgroundColor: semanticState.bg.fill.brand.primaryHover,
          },
          '&:active:not(:disabled):not([data-disabled])': {
            backgroundColor: semanticState.bg.fill.brand.primaryActive,
          },
        },
      },
      // secondary = surface + border.
      secondary: {
        backgroundColor: semantic.bg.surface.primary,
        color: semantic.text.primary,
        border: `1px solid ${semantic.border.primary}`,
        selectors: {
          '&:hover:not(:disabled):not([data-disabled])': {
            backgroundColor: semanticState.bg.surface.primaryHover,
          },
        },
      },
    },
    size: {
      sm: {
        ...typography(vars.font.label.medium),
        padding: `${vars.space[50]} ${vars.space[100]}`,
        borderRadius: vars.radius[100],
      },
      md: {
        ...typography(vars.font.body.medium),
        padding: `${vars.space[100]} ${vars.space[200]}`,
        borderRadius: vars.radius[200],
      },
      lg: {
        ...typography(vars.font.body.large),
        padding: `${vars.space[150]} ${vars.space[300]}`,
        borderRadius: vars.radius[200],
      },
    },
    fullWidth: {
      true: { width: '100%' },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});
```

> 주: `vars`(primitive)는 색상이 아닌 `space`/`radius`/`font`에만 사용. 색상은 전부 `semantic`. 색상 토큰의 primitive 직접 참조가 0건인지 다음 스텝에서 확인.

- [ ] **Step 2: primitive 색상 참조 0건 검증**

Run: `grep -n "vars.color" src/components/Button/Button.css.ts`
Expected: 결과 없음 (exit 1).

- [ ] **Step 3: 타입체크**

Run: `pnpm typecheck`
Expected: PASS.

- [ ] **Step 4: 커밋**

```bash
git add src/components/Button/Button.css.ts
git commit -m "refactor: Button.css.ts references semantic tokens only"
```

---

## Task B3: Button.tsx → Base UI Button 래핑

**Files:**
- Modify: `src/components/Button/Button.tsx`

**Interfaces:**
- Consumes: `button` recipe (B2), `@base-ui/react/button`.
- Produces: `export const Button`, `export interface ButtonProps`. props = native button attrs + `variant`/`size`/`fullWidth` (enum, recipe variants에서 파생).

- [ ] **Step 1: Button.tsx 교체**

`src/components/Button/Button.tsx`:

```tsx
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import type { RecipeVariants } from '@vanilla-extract/recipes';
import { button } from './Button.css';

type ButtonVariants = NonNullable<RecipeVariants<typeof button>>;

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariants {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, fullWidth, className, ...props }, ref) => {
    const recipeClass = button({ variant, size, fullWidth });
    return (
      <BaseButton
        ref={ref}
        className={className ? `${recipeClass} ${className}` : recipeClass}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
```

- [ ] **Step 2: 타입체크**

Run: `pnpm typecheck`
Expected: PASS. (Base UI Button이 native button props를 받으므로 spread 호환.)

- [ ] **Step 3: 커밋**

```bash
git add src/components/Button/Button.tsx
git commit -m "feat: wrap Button on @base-ui/react Button"
```

---

## Task B4: Button.stories.tsx → variant×size×state 커버

**Files:**
- Modify: `src/components/Button/Button.stories.tsx`

**Interfaces:**
- Consumes: `Button`, `ButtonProps` (B3).

- [ ] **Step 1: 현재 stories 확인**

Run: `cat src/components/Button/Button.stories.tsx`
기존 구조(meta + 스토리)를 파악하고 아래 항목을 모두 포함하도록 보강한다.

- [ ] **Step 2: stories 보강**

다음 스토리를 포함시킨다 (기존 CSF 형식 유지):
- `AllVariants` — primary, secondary (ghost 없음).
- `Sizes` — sm/md/lg 한 화면.
- `Disabled`, `FullWidth`.
- 기본 모드는 dark(`:root`). Storybook 배경을 어둡게 두거나, light 확인용으로 `data-theme="light"` 래퍼 스토리 1개 추가 권장.

예 (CSF3):

```tsx
export const AllVariants = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
    </div>
  ),
};

export const Sizes = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const Disabled = {
  args: { disabled: true, children: 'Disabled' },
};

export const FullWidth = {
  args: { fullWidth: true, children: 'Full width' },
};
```

> stories의 `style={{}}`는 데모 레이아웃 한정 허용 (컴포넌트 스타일 아님).

- [ ] **Step 3: Storybook 빌드 검증**

Run: `pnpm build-storybook`
Expected: PASS (빌드 에러 0). `:root`에 semantic 변수가 들어가 Button 색이 적용되는지 빌드 산출물/로컬 `pnpm dev`로 시각 확인.

- [ ] **Step 4: 커밋**

```bash
git add src/components/Button/Button.stories.tsx
git commit -m "test: cover Button variants/sizes/states in Storybook"
```

---

## Task C1: docs/design.md 작성

**Files:**
- Create: `docs/design.md`

**Interfaces:**
- Consumes: `docs/semantic-token-map.md` (A1), 기존 `docs/token.md`.

- [ ] **Step 1: design.md 작성**

`docs/design.md` (KO, 기존 docs 톤). 다음 섹션 포함:

1. **철학** — 디자이너·개발자·PM·AI가 동일 인터페이스(토큰·props) 공유.
2. **토큰 3레이어** — Primitive → Semantic → Component. 표로 위치·역할.
3. **규칙** — Semantic만 참조 / 스타일은 `.css.ts` / props enum / Base UI 확장 / 네이밍 `system.category.property.variant.state`.
4. **모드** — **Dark = 기본**(`:root`), Light = `[data-theme="light"]`. contract + assignVars 구조. state 토큰은 임시(디자이너 협의 전).
5. **토큰 레퍼런스** — semantic 토큰 33개 표 (`docs/semantic-token-map.md`에서 복사) + Button variant 매핑.
6. 관련 문서 링크 (token/color/typography/spacing/radius).

- [ ] **Step 2: 커밋**

```bash
git add docs/design.md
git commit -m "docs: add design.md (philosophy + token layers + rules)"
```

---

## Task C2: llms.txt 작성

**Files:**
- Create: `llms.txt`

**Interfaces:**
- Consumes: Button API (B3), `semantic` export (A2).

- [ ] **Step 1: llms.txt 작성**

루트 `llms.txt`. 사용자가 제시한 Base UI `llms.txt` 스타일(섹션 + 설명). 다음 포함:

```
# @growit/design-system

React 디자인 시스템. 토큰(primitive→semantic) + Base UI 래핑 컴포넌트.

## 설치
npm install @growit/design-system

## 사용
import { Button } from '@growit/design-system';
import '@growit/design-system/styles.css';   // 필수: 토큰/컴포넌트 CSS

<Button variant="primary" size="md">확인</Button>

## 토큰
import { vars, semantic } from '@growit/design-system';
- vars: primitive (color/font/space/radius)
- semantic: 역할 기반 (bg/text/border . variant . state). 컴포넌트는 semantic만 참조.

## 컴포넌트

### Button
Base UI Button 래핑. a11y/키보드 위임.
Props (모두 enum):
- variant: "primary" | "secondary"  (기본 primary. primary=brand/lime, secondary=surface+border)
- size: "sm" | "md" | "lg"  (기본 md)
- fullWidth: boolean
- + 표준 <button> 속성 (disabled, onClick, type, ...)

## 테마(모드)
- 기본 = Dark (:root). Light = 상위 요소에 data-theme="light".
- import { semantic, semanticState } from '@growit/design-system';
```

- [ ] **Step 2: 커밋**

```bash
git add llms.txt
git commit -m "docs: add llms.txt usage guide"
```

---

## Task D1: package.json 메타 정비

**Files:**
- Modify: `package.json`

**Interfaces:**
- Consumes: B1의 dependencies.

- [ ] **Step 1: 메타 필드 추가/수정**

`package.json`에 다음 추가/확정:

```json
{
  "license": "MIT",
  "author": "wonchang0314",
  "keywords": ["react", "design-system", "ui", "vanilla-extract", "base-ui", "components"],
  "repository": { "type": "git", "url": "git+https://github.com/wonchang0314/growit-design-system.git" },
  "homepage": "https://github.com/wonchang0314/growit-design-system#readme",
  "bugs": { "url": "https://github.com/wonchang0314/growit-design-system/issues" },
  "publishConfig": { "access": "public" },
  "engines": { "node": ">=18" }
}
```

(repository URL은 실제 원격이 다르면 그에 맞춰 교체.)

- [ ] **Step 2: 타입체크 + 빌드 깨지지 않는지 확인**

Run: `pnpm build`
Expected: PASS.

- [ ] **Step 3: 커밋**

```bash
git add package.json
git commit -m "chore: fill package.json metadata for publish"
```

---

## Task D2: README.md + LICENSE

**Files:**
- Create: `README.md`
- Create: `LICENSE`

- [ ] **Step 1: LICENSE (MIT) 작성**

`LICENSE` — 표준 MIT 텍스트. 저작권 줄:

```
MIT License

Copyright (c) 2026 wonchang0314

Permission is hereby granted, free of charge, to any person obtaining a copy
... (표준 MIT 전문) ...
```

- [ ] **Step 2: README.md 작성**

`README.md` (설치·사용·토큰 예시·문서 링크). `llms.txt`의 사용 예시 + `docs/design.md` 링크 포함.

- [ ] **Step 3: 커밋**

```bash
git add README.md LICENSE
git commit -m "docs: add README and MIT LICENSE"
```

---

## Task D3: Changesets + 릴리스 워크플로우 (게이트)

**Files:**
- Create: `.changeset/config.json`
- Create: `.github/workflows/release.yml`
- Modify: `package.json` (changeset 스크립트)

- [ ] **Step 1: Changesets 설치 + 초기화**

Run: `pnpm add -D @changesets/cli && pnpm changeset init`
Expected: `.changeset/config.json` 생성.

- [ ] **Step 2: config 확인**

`.changeset/config.json`의 `access`를 `"public"`, `baseBranch`를 `"main"`으로 설정.

- [ ] **Step 3: package.json 스크립트 추가**

```json
"scripts": {
  "changeset": "changeset",
  "version": "changeset version",
  "release": "pnpm build && changeset publish"
}
```

- [ ] **Step 4: release 워크플로우 (자동 publish 비활성)**

`.github/workflows/release.yml` — `workflow_dispatch`(수동)만 트리거. `build` + `typecheck` + `build-storybook`까지 수행하고 **publish 스텝은 주석 처리/비활성**(토큰 준비 전):

```yaml
name: release
on:
  workflow_dispatch:
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm typecheck
      - run: pnpm build
      - run: pnpm build-storybook
      # - run: pnpm release   # NPM_TOKEN 준비 후 활성화
```

- [ ] **Step 5: 커밋**

```bash
git add .changeset package.json .github/workflows/release.yml
git commit -m "ci: add changesets and gated release workflow"
```

---

## Task D4: 빌드 산출물 + npm pack 검증 (실배포 없음)

**Files:** 없음 (검증 전용)

- [ ] **Step 1: 클린 빌드**

Run: `pnpm build`
Expected: PASS.

- [ ] **Step 2: dist 산출물 4종 확인**

Run: `ls dist`
Expected: `index.js`, `index.cjs`, `index.d.ts`, `style.css` 모두 존재.

- [ ] **Step 3: pack 내용 검사**

Run: `npm pack --dry-run`
Expected: tarball에 `dist/**`, `README.md`, `LICENSE`만 포함 (src·docs·.changeset 제외). 누락/과포함 있으면 `files` 필드 조정.

- [ ] **Step 4: 샘플 앱 import 검증**

Run:
```bash
npm pack
# 임시 Vite React 앱 생성 후:
#   npm install ../growit-design-system-0.0.1.tgz
#   App.tsx 에 import { Button } from '@growit/design-system';
#                 import '@growit/design-system/styles.css';
#   <Button variant="primary">OK</Button> 렌더 → 색/스타일 적용 확인
```
Expected: Button이 semantic 토큰 색으로 렌더됨. 콘솔 에러 0.

- [ ] **Step 5: progress.md 갱신 + 커밋**

`docs/progress.md`에서 Phase 2 블로커 해제, Button semantic 적용 완료, Phase 5 검증 상태 반영.

```bash
git add docs/progress.md
git commit -m "docs: update progress (semantic layer + Button slice done)"
```

---

## Self-Review 결과

- **Spec 커버리지:** Phase A(A1·A2) / B(B1~B4) / C(C1·C2) / D(D1~D4) 모두 spec 4 Phase에 1:1 대응. DoD 6항목 전부 task 존재.
- **Placeholder:** 색상 매핑값은 A1에서 추출(폴백 확정값 제공) → A2가 concrete 코드. "TBD" 없음.
- **타입 일관성:** `semantic` contract 키(A2) ↔ `Button.css.ts` 참조(B2) ↔ Button props(B3) ↔ llms.txt/README 문서(C2/D2) 명칭 일치 (`variant: primary|secondary|ghost`, `size: sm|md|lg`, `fullWidth`).
- **알려진 실행 전제:** Task A1은 Notion MCP 인증 필요. 미인증 시 폴백 표(현 Button primitive)로 진행 가능 — plan 자체는 막히지 않음.
