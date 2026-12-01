import { putPlayerIndex } from '../../../../lib/api';
import { usePlaylistStore } from '../../_stores/usePlaylistStore';

export const playTrack = async (index: number) => {
  await putPlayerIndex(index);
  usePlaylistStore.setState({ index });
};
