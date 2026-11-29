import { useGalleryStore } from '../../../_stores/useGalleryStore';

export const loadPhotos = async () => {
  const response = await fetch('/api/photos');
  const photos: string[] = await response.json();
  useGalleryStore.setState({ photos });
};
