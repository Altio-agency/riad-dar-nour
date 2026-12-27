import { Icon } from '@/components/ui/Icon';
import { defaultLabels } from '@/lib/labels';
import { cn } from '@/lib/utils';
import type { AmenityKey, IconName } from '@/types';
import type { AmenityLabels } from '@/types/labels';
import styles from './AmenitiesList.module.scss';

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
      {title ? <h2 className={styles.amenitiesListTitle}>{title}</h2> : null}
      <ul className={cn(styles.amenitiesListGrid, columns === 3 && styles.amenitiesListGridIsWide)}>
        {amenities.map((key) => (
          <li key={key} className={styles.amenitiesListItem}>
            <span className={styles.amenitiesListIconBox}>
              <Icon name={icons[key]} size={18} />
            </span>
            <span>{labels[key]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
