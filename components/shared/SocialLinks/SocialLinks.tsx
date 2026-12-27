import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';
import type { SocialLink } from '@/types';

export interface SocialLinksProps {
  links?: SocialLink[];
  size?: 'sm' | 'md';
  className?: string;
}

export function SocialLinks({
  links = [{ platform: 'instagram', url: 'https://instagram.com', label: 'Instagram' }],
  size = 'md',
  className,
}: SocialLinksProps) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-2', className)}>
      {links.map((link) => (
        <li key={link.platform}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className={cn(
              'grid place-items-center rounded-full border border-tint transition-colors duration-300 hover:border-brass hover:text-brass',
              size === 'sm' ? 'h-9 w-9' : 'h-11 w-11',
            )}
          >
            <Icon name={link.platform} size={size === 'sm' ? 16 : 18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
