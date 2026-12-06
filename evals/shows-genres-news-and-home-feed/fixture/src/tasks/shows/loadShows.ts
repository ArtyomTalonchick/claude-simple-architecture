import { getShows } from '../../lib/api';
import { useShowsStore } from '../../stores/useShowsStore';

type LoadShowsOptions = {
  query?: string;
  genre?: string;
  // What a failed request does to the shows on screen.
  onFailure?: 'clear' | 'keepShown';
};

export const loadShows = async ({ query, genre, onFailure = 'clear' }: LoadShowsOptions) => {
  try {
    const shows = await getShows({ query, genre });
    useShowsStore.setState({ shows, failed: false });
  } catch {
    if (onFailure === 'keepShown') useShowsStore.setState({ failed: true });
    else useShowsStore.setState({ shows: [], failed: true });
  }
};
