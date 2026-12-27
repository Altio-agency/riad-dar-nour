import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { IconName } from '@/types';
import { Icon } from '../Icon';
import styles from './Button.module.scss';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'ghostLight' | 'light' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonShape = 'pill' | 'arch' | 'square';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 'arch' gives the button a rounded, doorway-like top. */
  shape?: ButtonShape;
  /** Renders a link instead of a button. Internal paths are locale-aware. */
  href?: string;
  /** Opens external links in a new tab. */
  external?: boolean;
  icon?: IconName;
  iconPosition?: 'start' | 'end';
  fullWidth?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary: styles.buttonVariantPrimary,
  secondary: styles.buttonVariantSecondary,
  outline: styles.buttonVariantOutline,
  ghost: styles.buttonVariantGhost,
  ghostLight: styles.buttonVariantGhostLight,
  light: styles.buttonVariantLight,
  link: styles.buttonVariantLink,
};

const sizes: Record<ButtonSize, string> = {
  sm: styles.buttonSizeSm,
  md: styles.buttonSizeMd,
  lg: styles.buttonSizeLg,
};

const shapes: Record<ButtonShape, string> = {
  pill: styles.buttonShapePill,
  arch: styles.buttonShapeArch,
  square: styles.buttonShapeSquare,
};

function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:|#)/.test(href);
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children = 'Book now',
    variant = 'primary',
    size = 'md',
    shape = 'pill',
    href,
    external,
    icon,
    iconPosition = 'end',
    fullWidth,
    className,
    type = 'button',
    ...rest
  },
  ref,
) {
  const classes = cn(
    styles.button,
    styles.buttonMotion,
    variant !== 'link' && sizes[size],
    variant !== 'link' && shapes[shape],
    variants[variant],
    fullWidth && styles.buttonIsFullWidth,
    className,
  );

  const content = (
    <>
      {icon && iconPosition === 'start' ? <Icon name={icon} size={18} /> : null}
      <span>{children}</span>
      {icon && iconPosition === 'end' ? <Icon name={icon} size={18} className={styles.buttonIcon} /> : null}
    </>
  );

  if (href) {
    if (isExternal(href)) {
      return (
        <a
          href={href}
          className={classes}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={rest['aria-label']}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={rest['aria-label']}>
        {content}
      </Link>
    );
  }

  return (
    <button ref={ref} type={type} className={classes} {...rest}>
      {content}
    </button>
  );
});
