import { usePlaylistStore } from '../../_stores/usePlaylistStore';

export const playTrack = async (index: number) => {
  await fetch('/api/player', { method: 'PUT', body: JSON.stringify({ index }) });
  usePlaylistStore.setState({ index });
};
