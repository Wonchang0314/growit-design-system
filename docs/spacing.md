# Spacing

## About

모든 레이아웃과 컴포넌트의 간격은 **8px(0.5rem) 기본 단위**를 기준으로 설계되었습니다. 일관된 간격 시스템을 통해 UI의 밀도를 관리하고, 시각적 계층 구조를 명확히 하여 사용자에게 안정적인 경험을 제공합니다.

> 정의 위치: `src/styles/foundation.css.ts` → `vars.space[<scale>]`

---

## 1. Spec

기본 단위를 100%(`space.100`)로 잡고, 그 비율에 따라 토큰명을 명명합니다.

| Token Name | Multiplier | Size (rem) | Size (px) |
| --- | --- | --- | --- |
| `space[0]` | 0× | 0rem | 0px |
| `space[25]` | 0.25× | 0.125rem | 2px |
| `space[50]` | 0.5× | 0.25rem | 4px |
| `space[75]` | 0.75× | 0.375rem | 6px |
| `space[100]` | 1× | 0.5rem | 8px |
| `space[150]` | 1.5× | 0.75rem | 12px |
| `space[200]` | 2× | 1rem | 16px |
| `space[300]` | 3× | 1.5rem | 24px |
| `space[400]` | 4× | 2rem | 32px |
| `space[500]` | 5× | 2.5rem | 40px |
| `space[600]` | 6× | 3rem | 48px |
| `space[800]` | 8× | 4rem | 64px |
| `space[1000]` | 10× | 5rem | 80px |

---

## 2. Usage

| 그룹 | 범위 | 사용처 |
| --- | --- | --- |
| **Small** | 0px ~ 8px (`space[0]` ~ `space[100]`) | 컴포넌트 내부의 밀접한 관계를 가진 요소들 (아이콘+라벨, 입력창 내부 패딩 등) |
| **Medium** | 12px ~ 24px (`space[150]` ~ `space[300]`) | 연관된 컴포넌트 그룹이나 카드, 모달 등 독립된 컨텐츠 블록의 내부 여백 |
| **Large** | 32px ~ 80px (`space[400]` ~ `space[1000]`) | 페이지의 큰 섹션을 나누거나, 정보의 그룹핑이 완전히 달라지는 레이아웃 레벨 |

---

## 3. Do / Don't

**Do**

- 모든 간격은 가급적 정의된 `space` 토큰을 사용하며, 8의 배수 리듬을 유지하세요.
- 관련 있는 요소는 좁은 간격(`space[100]` 이하)으로, 관련 없는 요소는 넓은 간격(`space[200]` 이상)으로 배치하여 구조를 시각화하세요.

**Don't**

- `13px`, `17px` 등 시스템에 정의되지 않은 임의의 수치를 사용하지 마세요.
- 대칭이 필요한 컨테이너(버튼, 카드 등)에서 좌우/상하 패딩을 이유 없이 다르게 설정하지 마세요.

---

## 사용 예시

```ts
// Card.css.ts
style({
  padding: vars.space[300],                              // 24px
  gap: vars.space[150],                                  // 12px
  margin: `${vars.space[400]} ${vars.space[200]}`,       // 32px 16px
});
```
