import type { GalleryCategory, GalleryImage, ImageAsset } from '@/types';
import { photos } from './images';

const item = (id: string, category: GalleryCategory, image: ImageAsset): GalleryImage => ({
  id,
  category,
  ...image,
});

export const gallery: GalleryImage[] = [
  item('g1', 'courtyard', photos.fountain),
  item('g2', 'rooms', photos.roomWarm),
  item('g3', 'rooftop', photos.plungePool),
  item('g4', 'dining', photos.tagine),
  item('g5', 'courtyard', photos.arches),
  item('g6', 'medina', photos.medinaAlley),
  item('g7', 'rooms', photos.roomElegant),
  item('g8', 'dining', photos.dinner),
  item('g9', 'courtyard', photos.blueCourtyard),
  item('g10', 'rooftop', photos.whiteArches),
  item('g11', 'rooms', photos.roomBoho),
  item('g12', 'medina', photos.jemaa),
  item('g13', 'dining', photos.mezze),
  item('g14', 'courtyard', photos.salon),
  item('g15', 'medina', photos.koutoubia),
  item('g16', 'rooms', photos.roomCalm),
];

export const galleryCategories: GalleryCategory[] = ['courtyard', 'rooms', 'rooftop', 'dining', 'medina'];
