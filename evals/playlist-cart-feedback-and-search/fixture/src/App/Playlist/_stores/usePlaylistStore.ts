import { create } from 'zustand';

type PlaylistState = { tracks: string[]; index: number };

export const usePlaylistStore = create<PlaylistState>()(() => ({
  tracks: ['Intro', 'Morning', 'Harbour', 'Outro'],
  index: 0,
}));
