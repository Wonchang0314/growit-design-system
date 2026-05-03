# Design Tokens

## About

우리 팀은 디자이너, 개발자, PM, 그리고 AI까지 모든 주체가 동일한 방식으로 UI를 이해하고 생성할 수 있는 환경을 지향합니다. 이 디자인 시스템은 아이디어를 빠르게 구현하기 위한 **공통 실행 규칙(Shared Execution Rules)** 입니다.

---

## 🔹 Design Principles

### 1. AI 친화적인 구조를 사용합니다

모든 요소는 의미 기반으로 구조화된 이름을 사용합니다. 이름만으로 역할과 사용 맥락을 이해할 수 있어야 합니다.

**[type]-[role]-[variant]-[state]**

```
color.action.primary.default
color.action.primary.hover

button.submit.primary.default
button.submit.primary.disabled
```

**Do**

- 역할 중심으로 네이밍합니다 (action, submit, primary)
- 계층 구조를 유지합니다 (type → role → variant → state)
- 동일한 의미에는 동일한 이름을 사용합니다

**Don't**

- 값 기반 네이밍 (`blue-500`)
- 의미 없는 순번 (`button-01`)
- 축약어 및 임의 네이밍

---

### 2. 디자인과 개발은 동일한 인터페이스를 사용합니다

모든 컴포넌트는 props 기반 인터페이스로 정의하며, Figma, 문서, 코드에서 동일한 구조를 유지합니다.

```tsx
<Button
  variant="primary"
  size="md"
  state="disabled"
/>
```

```
Button
  variant: primary | secondary
  size: sm | md | lg
  state: default | hover | disabled
```

**Do**

- 모든 속성은 enum 형태로 정의합니다
- 동일한 props 구조를 모든 환경에서 유지합니다
- 설명이 아닌 값으로 의도를 표현합니다

**Don't**

- "강조 버튼", "작은 버튼" 같은 서술형 정의
- Figma와 코드 간 다른 구조 사용
- 자유 입력 값 사용

---

### 3. Base UI 기반으로 구현합니다

모든 컴포넌트는 검증된 [Base UI](https://base-ui.com/)를 기반으로 확장합니다. 이를 통해 접근성과 인터랙션 구조를 기본으로 확보하고, 그 위에 일관된 스타일과 규칙을 적용합니다.

Base UI는 ARIA를 포함한 접근성 구조를 제공하므로 별도의 추가 작업 없이도 표준을 충족할 수 있습니다.

컴포넌트는 **slot 기반 구조**로 설계하여 내부 요소를 고정하지 않고 조합 방식으로 확장합니다.

---

## 🔹 Naming Convention

모든 요소는 일관된 구조로 네이밍합니다. 네이밍은 사람이 아니라 **시스템과 AI가 이해하는 기준**입니다.

```
system.category.property.variant.state
```

| 세그먼트 | 의미 | 예시 |
| --- | --- | --- |
| **system** | 도메인 그룹 | `color`, `font`, `space` |
| **category** | 리소스 타입 | `color`, `spacing`, `typography` |
| **property** | 스타일 속성 | `bg`, `text`, `border`, `icon` |
| **variant** | 의미 / 역할 | `primary`, `secondary`, `surface` |
| **state** | 상태 | `default`, `hover`, `disabled` |

**Do**

- 구조를 항상 동일하게 유지합니다
- 의미 기반으로 네이밍합니다
- 단어는 풀네임을 사용합니다
- 동일한 의미에는 동일한 이름을 사용합니다

**Don't**

- 값 기반 네이밍 (`blue-500`, `16px`)
- 축약어 (`btn`, `txt`)
- 순번 (`button-01`)
- 문맥 없이 의미가 불분명한 이름

---

## 🔹 토큰 카테고리

| 카테고리 | 정의 위치 | 문서 |
| --- | --- | --- |
| **Color** | `src/styles/foundation.css.ts` (primitive) → `semantic.css.ts` (semantic) | [color.md](./color.md) |
| **Typography** | `src/styles/foundation.css.ts` `font.*` | [typography.md](./typography.md) |
| **Space** | `src/styles/foundation.css.ts` `space.*` | [spacing.md](./spacing.md) |
| **Radius** | `src/styles/foundation.css.ts` `radius.*` | [radius.md](./radius.md) |
