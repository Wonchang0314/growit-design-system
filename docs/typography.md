# Typography

## About

사용자에게 명확한 정보 구조를 전달하고 브랜드의 신뢰감을 형성하기 위한 타이포그래피 시스템입니다. 가독성(Readability)과 효율적인 공간 활용을 최우선으로 설계되었습니다.

> 정의 위치: `src/styles/foundation.css.ts` → `vars.font.<role>.<scale>`
> 사용 헬퍼: `src/styles/typography.ts` → `typography(vars.font.body.medium)` 으로 4개 속성 한번에 spread

---

## 1. Spec

| Token Name | Weight | Size (rem / px) | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- |
| `font.display.xlarge` | Bold (700) | 3.5rem (56px) | 1.15 | -0.02em |
| `font.display.large` | Bold (700) | 2.5rem (40px) | 1.2 | -0.01em |
| `font.title.large` | Bold (700) | 2.25rem (36px) | 1.22 | -0.01em |
| `font.title.medium` | Bold (700) | 1.75rem (28px) | 1.28 | -0.01em |
| `font.title.small` | Bold (700) | 1.5rem (24px) | 1.33 | -0.01em |
| `font.heading.medium` | Bold (700) | 1.375rem (22px) | 1.27 | 0 |
| `font.heading.small` | Bold (700) | 1.25rem (20px) | 1.3 | 0 |
| `font.body.large` | Regular (400) | 1.125rem (18px) | 1.5 | 0 |
| `font.body.medium` | Regular (400) | 1rem (16px) | 1.5 | 0 |
| `font.label.medium` | Medium (500) | 0.875rem (14px) | 1.42 | 0 |
| `font.label.small` | Medium (500) | 0.8125rem (13px) | 1.38 | 0 |
| `font.caption` | Regular (400) | 0.75rem (12px) | 1.33 | 0 |

---

## 2. Usage

#### Display & Title

서비스의 메인 랜딩 페이지, 대시보드의 핵심 지표, 히어로 섹션 등 시선을 강하게 끌어야 하는 곳에 사용합니다.

#### Heading

아티클의 섹션 구분이나 모달 창의 제목 등 정보의 위계를 나누는 데 사용합니다.

#### Body

일반적인 본문 컨텐츠, 게시글 내용 등 긴 텍스트 읽기가 필요한 곳에 사용합니다.

#### Label

버튼 내부 텍스트, 입력 폼(Input)의 라벨, 데이터 태그(Tag) 등 인터페이스 요소에 적용합니다.

#### Caption

이미지 설명, 푸터 정보, 데이터의 부연 설명 등 부차적인 정보를 전달할 때 사용합니다.

---

## 3. Do / Don't

**Do**

- 상위 제목부터 순서대로 사용하여 사용자가 정보의 중요도를 직관적으로 파악하게 하세요.
- 텍스트 블록 사이에는 정의된 행간(Line height) 이상의 여백을 두어 가독성을 확보하세요.
- 가급적 좌측 정렬을 기본으로 하여 시선의 흐름을 일정하게 유지하세요.

**Don't**

- 정의된 Letter-spacing 값을 임의로 변경하여 폰트의 균형을 깨뜨리지 마세요.
- 한 화면에 두 개 이상의 Display 폰트를 사용하여 시선을 분산시키지 마세요.
- 배경색과 폰트 색상의 대비가 낮아 가독성이 떨어지는 조합은 피하세요. (WCAG 2.1 기준 준수 권장)

---

## 사용 예시

```ts
// Button.css.ts
import { style } from '@vanilla-extract/css';
import { vars } from '../../styles/foundation.css';
import { typography } from '../../styles/typography';

export const label = style({
  ...typography(vars.font.label.medium),
  color: vars.text.primary.default,  // semantic 토큰
});
```
