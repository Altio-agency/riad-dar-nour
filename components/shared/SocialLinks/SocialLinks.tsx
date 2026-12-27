import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';
import type { SocialLink } from '@/types';
import styles from './SocialLinks.module.scss';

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
    <ul className={cn(styles.socialLinksList, className)}>
      {links.map((link) => (
        <li key={link.platform}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className={cn(
              styles.socialLinksLink,
              size === 'sm' ? styles.socialLinksLinkIsSmall : styles.socialLinksLinkIsRegular,
            )}
          >
            <Icon name={link.platform} size={size === 'sm' ? 16 : 18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
