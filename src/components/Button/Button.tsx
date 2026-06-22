import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import type { RecipeVariants } from '@vanilla-extract/recipes';
import { button } from './Button.css';

type ButtonVariants = NonNullable<RecipeVariants<typeof button>>;

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariants {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, fullWidth, className, ...props }, ref) => {
    const recipeClass = button({ variant, size, fullWidth });
    return (
      <BaseButton
        ref={ref}
        className={className ? `${recipeClass} ${className}` : recipeClass}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
