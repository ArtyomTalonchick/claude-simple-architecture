import { create } from 'zustand';

type GalleryState = { photos: string[] };

export const useGalleryStore = create<GalleryState>()(() => ({ photos: [] }));
