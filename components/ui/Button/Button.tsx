import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { IconName } from '@/types';
import { Icon } from '../Icon';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'light' | 'link';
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
  primary: 'bg-accent text-on-accent hover:bg-accent/90 shadow-[0_10px_30px_-12px_rgb(var(--color-accent)/0.7)]',
  secondary: 'bg-ink text-canvas hover:bg-ink/90',
  outline: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink/5',
  ghost: 'text-ink hover:bg-ink/5',
  light: 'bg-sand/95 text-indigo hover:bg-sand backdrop-blur',
  link: 'text-accent-text underline-offset-4 hover:underline px-0 py-0',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm gap-2',
  md: 'h-12 px-6 text-[0.95rem] gap-2.5',
  lg: 'h-14 px-8 text-base gap-3',
};

const shapes: Record<ButtonShape, string> = {
  pill: 'rounded-full',
  arch: 'rounded-t-[999px] rounded-b-md pt-1',
  square: 'rounded-md',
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
    'group/btn relative inline-flex select-none items-center justify-center whitespace-nowrap font-medium tracking-wide',
    'transition-all duration-300 ease-calm focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50',
    variant !== 'link' && sizes[size],
    variant !== 'link' && shapes[shape],
    variants[variant],
    fullWidth && 'w-full',
    className,
  );

  const content = (
    <>
      {icon && iconPosition === 'start' ? <Icon name={icon} size={18} /> : null}
      <span>{children}</span>
      {icon && iconPosition === 'end' ? (
        <Icon
          name={icon}
          size={18}
          className="transition-transform duration-300 ease-calm group-hover/btn:translate-x-0.5 rtl:group-hover/btn:-translate-x-0.5"
        />
      ) : null}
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
