import { usePlaylistStore } from '../_stores/usePlaylistStore';
import { playTrack } from './_tasks/playTrack';

export const usePresenter = () => {
  const tracks = usePlaylistStore((state) => state.tracks);
  const index = usePlaylistStore((state) => state.index);
  const next = () => {
    if (index < tracks.length - 1) playTrack(index + 1);
  };
  return { title: tracks[index], next };
};
