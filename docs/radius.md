# Radius

## About

제품 전반의 곡률 일관성을 위한 표준 가이드입니다. **4px을 기준점(`radius[100]`)으로 하는 Step-based Scale**을 사용하여 논리적 위계와 협업 효율을 확보합니다.

> 정의 위치: `src/styles/foundation.css.ts` → `vars.radius[<scale>]`

---

## 1. Spec

| Token Name | Value (px) |
| --- | --- |
| `radius[50]` | 2px |
| `radius[100]` | 4px |
| `radius[150]` | 6px |
| `radius[200]` | 8px |
| `radius[300]` | 12px |
| `radius[400]` | 16px |
| `radius[500]` | 20px |
| `radius[600]` | 24px |
| `radius[800]` | 32px |
| `radius[1000]` | 40px |
| `radius[1200]` | 48px |
| `radius[1600]` | 64px |
| `radius.full` | 999px |

---

## 2. Usage

> TBD — 컴포넌트별 권장 radius 매핑은 컴포넌트 작업 진행하면서 정리.

---

## 3. Do / Don't

**Do**

- 계층 구조를 위해 바깥쪽 컨테이너의 곡률을 안쪽 요소보다 크게 설정하세요.
- `radius[000]` 형태의 스케일 토큰을 일관되게 사용하세요.

**Don't**

- 가이드에 정의되지 않은 임의의 수치(예: `7px`, `10px`)를 생성하여 사용하지 마세요.
- `r-1`, `rd-150` 같은 임의의 줄임말을 사용하여 팀원과 AI에게 혼동을 주지 마세요.

---

## 사용 예시

```ts
// Card.css.ts
style({
  borderRadius: vars.radius[400],   // 16px (카드 외곽)
});

// Button 내부 아이콘 컨테이너
style({
  borderRadius: vars.radius[200],   // 8px (외곽보다 작게)
});

// Avatar
style({
  borderRadius: vars.radius.full,   // 999px (원형)
});
```
