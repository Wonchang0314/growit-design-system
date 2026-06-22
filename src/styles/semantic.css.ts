import {
  createThemeContract,
  assignVars,
  globalStyle,
} from '@vanilla-extract/css';
import { vars } from './foundation.css';

// Notion Foundation 기준 semantic 토큰. element.role.prominence.
// 컴포넌트는 이 contract만 참조한다 (primitive 직접 참조 금지).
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
// Button 인터랙션용 임시 토큰. 디자이너 협의 후 교체한다.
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
