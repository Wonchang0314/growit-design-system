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
