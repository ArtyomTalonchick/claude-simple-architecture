import { useEffect } from 'react';
import { useGalleryStore } from '../../_stores/useGalleryStore';
import { loadPhotos } from './_tasks/loadPhotos';

export const usePresenter = () => {
  const photos = useGalleryStore((state) => state.photos);
  useEffect(() => {
    loadPhotos();
  }, []);
  return { photos };
};
