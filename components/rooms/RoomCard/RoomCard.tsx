import Image from 'next/image';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { Link } from '@/i18n/navigation';
import { roomCardLabels, type RoomCardLabels } from '@/lib/labels';
import { cn, format } from '@/lib/utils';
import type { Locale, RoomData } from '@/types';

export interface RoomCardProps {
  room: RoomData;
  locale?: Locale;
  labels?: RoomCardLabels;
  /** 'feature' is taller with the tagline; 'compact' suits SimilarRooms. */
  variant?: 'default' | 'feature' | 'compact';
  /** Arch shape of the photo. */
  arch?: 'round' | 'pointed' | 'horseshoe';
  priority?: boolean;
  className?: string;
}

export function RoomCard({
  room,
  locale = 'en',
  labels = roomCardLabels(),
  variant = 'default',
  arch = 'round',
  priority = false,
  className,
}: RoomCardProps) {
  const image = room.images[0];
  const href = `/rooms/${room.slug}`;

  return (
    <article className={cn('group relative flex flex-col', className)}>
      <Link href={href} className="block focus-visible:outline-offset-8">
        <span className="sr-only">{room.name}</span>
        <ArchFrame variant={arch} aspect={variant === 'feature' ? '3 / 4' : variant === 'compact' ? '4 / 5' : '4 / 5'}>
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority}
              sizes={
                variant === 'compact'
                  ? '(min-width: 1024px) 25vw, 50vw'
                  : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
              }
              className="object-cover transition-transform duration-[1.6s] ease-calm group-hover:scale-105"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-overlay/50 via-transparent to-transparent opacity-80" />
          <div className="absolute inset-0 text-sand opacity-0 transition-opacity duration-700 group-hover:opacity-100">
            <ZelligePattern opacity={0.08} size={56} />
          </div>
          <span className="absolute bottom-4 start-4 rounded-full bg-sand/90 px-3 py-1 text-xs font-medium text-indigo backdrop-blur">
            {labels.views[room.view as keyof typeof labels.views]}
          </span>
        </ArchFrame>
      </Link>

      <div className={cn('flex flex-1 flex-col', variant === 'compact' ? 'pt-4' : 'pt-6')}>
        <div className="flex items-start justify-between gap-4">
          <h3 className={cn('font-heading leading-tight', variant === 'compact' ? 'text-2xl' : 'text-3xl')}>
            <Link href={href} className="link-underline pb-0.5">
              {room.name}
            </Link>
          </h3>
          <p className="shrink-0 pt-1 text-end text-sm text-ink-soft">
            <span className="block text-xs">{labels.from}</span>
            <Price amount={room.price} locale={locale} className="font-heading text-xl font-semibold text-ink" />
          </p>
        </div>
        {variant !== 'compact' ? <p className="mt-2 leading-relaxed text-ink-soft">{room.tagline}</p> : null}
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
          <li className="flex items-center gap-1.5">
            <Icon name="users" size={16} />
            {format(labels.sleeps, { count: room.capacity })}
          </li>
          <li className="flex items-center gap-1.5">
            <Icon name="ruler" size={16} />
            {format(labels.size, { size: room.size })}
          </li>
          {variant !== 'compact' ? (
            <li className="flex items-center gap-1.5">
              <Icon name="bed" size={16} />
              {labels.beds[room.bed as keyof typeof labels.beds]}
            </li>
          ) : null}
        </ul>
        {variant !== 'compact' ? (
          <Link
            href={href}
            className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-accent-text"
            tabIndex={-1}
            aria-hidden
          >
            <span className="link-underline pb-0.5">{labels.viewRoom}</span>
            <Icon
              name="arrow"
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
            />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
