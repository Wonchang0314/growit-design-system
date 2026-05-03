import { recipe } from '@vanilla-extract/recipes';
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
      '&:disabled': {
        cursor: 'not-allowed',
        opacity: 0.5,
      },
    },
  },
  variants: {
    variant: {
      primary: {
        backgroundColor: vars.color.blue[600],
        color: vars.color.white,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: vars.color.blue[700] },
          '&:active:not(:disabled)': { backgroundColor: vars.color.blue[800] },
        },
      },
      secondary: {
        backgroundColor: vars.color.white,
        color: vars.color.gray[900],
        border: `1px solid ${vars.color.gray[200]}`,
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: vars.color.gray[100] },
        },
      },
      ghost: {
        backgroundColor: 'transparent',
        color: vars.color.gray[900],
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: vars.color.gray[100] },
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
