import { getPhotos } from '../../../../lib/api';
import { useGalleryStore } from '../../../_stores/useGalleryStore';

export const loadPhotos = async () => {
  const photos = await getPhotos();
  useGalleryStore.setState({ photos });
};
