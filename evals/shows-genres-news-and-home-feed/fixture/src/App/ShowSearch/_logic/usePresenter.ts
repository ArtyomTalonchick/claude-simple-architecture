import { useState } from 'react';
import { useShowsStore } from '../../../stores/useShowsStore';
import { loadShows } from '../../../tasks/shows/loadShows';

export const usePresenter = () => {
  const shows = useShowsStore((state) => state.shows);
  const failed = useShowsStore((state) => state.failed);
  const [query, setQuery] = useState('');
  const onSearch = () => loadShows({ query });
  const rows = shows.map((show) => ({ id: show.id, text: `${show.title} (${show.year})` }));
  return {
    query,
    rows,
    errorText: failed ? 'The shows were not loaded' : null,
    onQueryChange: setQuery,
    onSearch,
  };
};
