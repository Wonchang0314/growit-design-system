# Semantic Token Map (Notion Foundation 기준)

> 출처: Notion Foundation 페이지 (디자이너 정의). MCP 인증 불가로 내용 직접 캡처(2026-06-22).
> 이 문서가 `src/styles/semantic.css.ts`의 단일 출처다. 값은 foundation primitive **이름**으로 매핑한다 (Notion의 hex는 동일 primitive의 oklch와 매칭).

## 핵심 원칙

- **네이밍:** `element.role.prominence.state` (없으면 default 생략).
  - element: `bg` / `bg.surface` / `bg.fill` / `text` / `border` / `icon`
  - role: brand / inverse / info / caution / critical / success / warning
  - prominence: primary / secondary / tertiary (default role에만)
- **Dark = 기본 모드** (growit 메인). Light = 보조.
  - 코드: `:root` = dark 값, `[data-theme="light"]` = light 값.
- 컴포넌트는 semantic만 참조. primitive 직접 참조 금지.
- **state 토큰(hover/active/disabled)은 Notion 미정의** ("개발자 협의 후 추가 예정"). 아래 "임시 state"는 dev 제안이며 디자이너 협의 후 교체 대상.

## 토큰 33개 → primitive 매핑

### bg
| semantic | Dark primitive | Light primitive |
| --- | --- | --- |
| `bg.default` | zinc[950] | zinc[50] |
| `bg.surface.primary` | neutral[900] | white |
| `bg.surface.secondary` | neutral[700] | zinc[100] |

### bg.fill
| semantic | Dark | Light |
| --- | --- | --- |
| `bg.fill.brand.primary` | lime[300] | lime[300] |
| `bg.fill.brand.secondary` | lime[900] | lime[100] |
| `bg.fill.inverse` | white | zinc[200] |
| `bg.fill.info` | blue[500] | blue[500] |
| `bg.fill.caution` | amber[500] | amber[500] |
| `bg.fill.critical` | red[500] | red[500] |
| `bg.fill.success` | green[500] | green[500] |
| `bg.fill.warning` | orange[500] | orange[500] |

### text
| semantic | Dark | Light |
| --- | --- | --- |
| `text.primary` | white | zinc[950] |
| `text.secondary` | zinc[400] | zinc[500] |
| `text.tertiary` | neutral[500] | zinc[400] |
| `text.critical` | red[400] | red[600] |
| `text.caution` | orange[400] | orange[600] |
| `text.info` | blue[400] | blue[600] |
| `text.success` | green[400] | green[600] |
| `text.warning` | orange[400] | orange[600] |

### border
| semantic | Dark | Light |
| --- | --- | --- |
| `border.primary` | zinc[800] | zinc[200] |
| `border.secondary` | neutral[600] | zinc[300] |
| `border.tertiary` | neutral[900] | neutral[100] |
| `border.brand` | lime[300] | lime[300] |
| `border.success` | green[500] | green[600] |
| `border.warning` | orange[500] | orange[600] |

### icon
| semantic | Dark | Light |
| --- | --- | --- |
| `icon.primary` | white | zinc[950] |
| `icon.secondary` | zinc[400] | zinc[500] |
| `icon.tertiary` | neutral[500] | zinc[400] |
| `icon.inverse` | zinc[950] | zinc[950] |
| `icon.critical` | red[500] | red[500] |
| `icon.caution` | amber[500] | amber[500] |
| `icon.success` | green[400] | green[600] |
| `icon.warning` | orange[400] | orange[600] |

> 주: Notion이 `icon.critical`(#fb2c36)와 `bg.fill.critical`(#ff383c)에 다른 hex를 "red-500"으로 표기 → 둘 다 `red[500]` primitive로 매핑(이름 기준). 디자이너 확인 시 조정.

## 임시 state 토큰 (PROVISIONAL — 디자이너 협의 전)

Button 인터랙션용. `semanticState` contract로 분리해 "임시"임을 명시. brand fill은 dark/light 동일하므로 hover/active도 동일 step.

| 토큰 | Dark | Light | 비고 |
| --- | --- | --- | --- |
| `bg.fill.brand.primaryHover` | lime[400] | lime[400] | brand primary 1단계 |
| `bg.fill.brand.primaryActive` | lime[500] | lime[500] | brand primary 2단계 |
| `bg.surface.primaryHover` | neutral[800] | zinc[100] | surface.primary hover |
| `text.onBrand` | zinc[950] | zinc[950] | lime 배경 위 텍스트(icon.inverse와 동일 개념) |

## Button variant → 토큰 매핑

| variant | bg | text | border | hover | active |
| --- | --- | --- | --- | --- | --- |
| `primary` | `bg.fill.brand.primary` (lime-300) | `text.onBrand` (zinc-950) | 없음 | `bg.fill.brand.primaryHover` | `bg.fill.brand.primaryActive` |
| `secondary` | `bg.surface.primary` | `text.primary` | 1px `border.primary` | `bg.surface.primaryHover` | — |

- disabled: `opacity: 0.5` (Base UI `[data-disabled]` / `:disabled`).
- ghost variant 제거 (Notion은 primary|secondary 2개만 정의).
