# Design

Growit Design System의 설계 철학과 토큰·컴포넌트 규칙을 정리한 문서입니다. 디자이너·개발자·PM·AI가 **동일한 인터페이스(토큰·props)** 로 UI를 이해하고 생성하는 것을 목표로 합니다.

---

## 1. 철학 — Shared Execution Rules

이 시스템은 아이디어를 빠르게 구현하기 위한 **공통 실행 규칙**입니다. 모든 주체가 같은 이름·같은 props·같은 구조를 사용하므로, Figma·문서·코드·AI 생성 결과가 일관됩니다.

- **AI 친화적 구조** — 모든 요소는 의미 기반으로 구조화된 이름을 가진다. 이름만으로 역할과 맥락을 이해할 수 있어야 한다.
- **디자인 = 개발 인터페이스** — 컴포넌트는 props 기반으로 정의하며, Figma·문서·코드에서 동일한 구조를 유지한다.
- **검증된 베이스 위 확장** — 모든 컴포넌트는 Base UI 위에 확장한다. 접근성·키보드 인터랙션은 Base UI에 위임한다.

---

## 2. 토큰 3레이어

토큰은 두 단계로 정의되며, 컴포넌트는 **항상 Semantic만 참조**합니다.

```
Primitive  →  Semantic  →  Component
(실제 값)     (의미·역할)    (사용처)
```

| 레이어 | 위치 | 역할 |
| --- | --- | --- |
| **Primitive** | `src/styles/foundation.css.ts` | 실제 색상·크기 값. Tailwind palette(oklch), space, radius, typography. |
| **Semantic** | `src/styles/semantic.css.ts` | `element.role.prominence` 구조로 의미 부여. Notion Foundation 기준. |
| **Component** | `src/components/*/[Name].css.ts` | semantic 토큰을 사용해 스타일 정의. |

### Semantic 네이밍 구조

`element . role . prominence . state` (없으면 default 생략)

| 레이어 | 설명 | 값 |
| --- | --- | --- |
| **element** | UI 요소 | `bg` / `bg.surface` / `bg.fill` / `text` / `border` / `icon` |
| **role** | 의미·역할 | brand / inverse / info / caution / critical / success / warning |
| **prominence** | 시각적 위계 (default role만) | primary / secondary / tertiary |
| **state** | 인터랙션 상태 | hover / active / selected / disabled |

- role 없으면 default → 생략 (`text.primary`)
- `brand / inverse / info / caution / critical / success / warning` 에는 prominence 없음
- **state 토큰은 디자이너 협의 후 추가 예정.** 현재 `semanticState`에 Button용 임시 토큰만 존재.

---

## 3. 모드 (Dark / Light)

- **Dark = 기본 모드** (growit 메인 테마). `:root`에 적용.
- **Light = 보조 모드.** 상위 요소에 `data-theme="light"` 지정 시 적용.

```tsx
<div data-theme="light">
  {/* 이 안의 컴포넌트는 light 토큰 값 사용 */}
</div>
```

구조: `createThemeContract`로 토큰 형태(shape)를 정의하고, `assignVars`로 `:root`(dark)와 `[data-theme="light"]`(light)에 각각 값을 할당합니다. 토큰 이름은 모드와 무관하게 동일하고 값만 바뀝니다.

---

## 4. 규칙

- **컴포넌트는 Semantic 토큰만 참조** — Primitive 직접 참조 금지 (`vars.color.lime[300]` ❌ → `semantic.bg.fill.brand.primary` ✅). 단 `space`/`radius`/`font`는 primitive(`vars`) 직접 사용.
- **스타일은 `.css.ts`에서 정의** — 인라인 `style={{}}` 금지 (데모/동적 값 한정 허용).
- **컴포넌트는 Base UI 위에 확장** — 접근성·키보드 인터랙션은 Base UI에 위임.
- **Props는 모두 enum** — `variant="primary"` 같은 명시적 값. 자유 입력·서술형 정의 금지.
- **네이밍 구조 `element.role.prominence.state` 유지** (semantic 토큰 기준) — 축약어·순번·값 기반 네이밍 금지.

---

## 5. 토큰 레퍼런스

전체 semantic 토큰(33개) + primitive 매핑은 [semantic-token-map.md](./semantic-token-map.md) 참조.

### Button variant 매핑

| variant | bg | text | border | hover | active |
| --- | --- | --- | --- | --- | --- |
| `primary` | `bg.fill.brand.primary` (lime) | `semanticState.text.onBrand` | — | brand primaryHover | brand primaryActive |
| `secondary` | `bg.surface.primary` | `text.primary` | 1px `border.primary` | surface primaryHover | — |

---

## 관련 문서

- [token.md](./token.md) — 토큰 철학·네이밍 규칙
- [color.md](./color.md) — 컬러 시스템 (Primitive + Semantic)
- [semantic-token-map.md](./semantic-token-map.md) — semantic 33토큰 → primitive 매핑
- [typography.md](./typography.md) · [spacing.md](./spacing.md) · [radius.md](./radius.md)
- [progress.md](./progress.md) — 진행 상황
