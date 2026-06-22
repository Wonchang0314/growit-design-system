# @growit/design-system

React 기반 디자인 시스템. 디자이너·개발자·PM·AI가 동일한 인터페이스(토큰·props)로 UI를 이해하고 생성하는 것을 목표로 합니다.

- **빌드**: Vite (library mode) — ESM / CJS / 타입 / CSS 출력
- **스타일**: vanilla-extract (zero-runtime CSS-in-TS)
- **컴포넌트 베이스**: [Base UI](https://base-ui.com/) (접근성·인터랙션 위임)
- **토큰**: Primitive → Semantic 2단계. 컴포넌트는 Semantic만 참조.

## 설치

```sh
npm install @growit/design-system
```

`react`, `react-dom` (^18)은 peer dependency입니다.

## 사용

```tsx
import { Button } from '@growit/design-system';
import '@growit/design-system/styles.css'; // 필수: 토큰 + 컴포넌트 CSS

export function Example() {
  return (
    <>
      <Button variant="primary" size="md">확인</Button>
      <Button variant="secondary">취소</Button>
    </>
  );
}
```

### 모드 (Dark / Light)

기본은 **Dark**(`:root`). Light는 상위 요소에 `data-theme="light"`:

```tsx
<div data-theme="light">
  <Button variant="primary">Light mode</Button>
</div>
```

### 토큰

```tsx
import { vars, semantic, semanticState } from '@growit/design-system';
```

- `vars` — primitive (color/font/space/radius)
- `semantic` — 역할 기반 토큰 (`semantic.bg.fill.brand.primary` 등)
- `semanticState` — 임시 state 토큰 (디자이너 협의 전)

## 문서

- [docs/design.md](./docs/design.md) — 설계 철학·토큰·규칙
- [docs/semantic-token-map.md](./docs/semantic-token-map.md) — semantic 33토큰 매핑
- [llms.txt](./llms.txt) — LLM/AI용 사용 가이드

## 개발

```sh
pnpm dev               # Storybook (port 6006)
pnpm build             # 라이브러리 빌드 (dist)
pnpm typecheck         # tsc --noEmit
pnpm build-storybook   # Storybook 정적 빌드
```

## License

MIT
