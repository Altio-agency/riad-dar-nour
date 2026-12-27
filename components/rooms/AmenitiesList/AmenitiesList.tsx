import { Icon } from '@/components/ui/Icon';
import { defaultLabels } from '@/lib/labels';
import { cn } from '@/lib/utils';
import type { AmenityKey, IconName } from '@/types';
import type { AmenityLabels } from '@/types/labels';

export interface AmenitiesListProps {
  amenities?: AmenityKey[];
  labels?: AmenityLabels;
  title?: string;
  columns?: 2 | 3;
  className?: string;
}

const icons: Record<AmenityKey, IconName> = {
  wifi: 'wifi',
  aircon: 'snowflake',
  heating: 'flame',
  fireplace: 'flame',
  bathtub: 'bath',
  rainShower: 'shower',
  privateTerrace: 'terrace',
  minibar: 'fridge',
  safe: 'lock',
  hairdryer: 'wind',
  robes: 'robe',
  teaSet: 'tea',
  desk: 'desk',
  sofaBed: 'sofa',
};

export function AmenitiesList({
  amenities = ['wifi', 'aircon', 'teaSet'],
  labels = defaultLabels.amenities,
  title,
  columns = 2,
  className,
}: AmenitiesListProps) {
  return (
    <div className={className}>
      {title ? <h2 className="mb-6 text-display-sm">{title}</h2> : null}
      <ul className={cn('grid gap-x-8 gap-y-4 sm:grid-cols-2', columns === 3 && 'lg:grid-cols-3')}>
        {amenities.map((key) => (
          <li key={key} className="flex items-center gap-4 border-b border-line pb-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-t-[999px] rounded-b-sm bg-brass/15 text-ink">
              <Icon name={icons[key]} size={18} />
            </span>
            <span>{labels[key]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
