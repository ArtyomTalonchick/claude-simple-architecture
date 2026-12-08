import { useExpanded } from './hooks/useExpanded';

const REVIEWS = ['Great book', 'Too long', 'Read it twice', 'A gift for my son'];

export const usePresenter = () => {
  const { isExpanded, toggle } = useExpanded();
  return {
    reviews: isExpanded ? REVIEWS : REVIEWS.slice(0, 2),
    toggleLabel: isExpanded ? 'Show less' : 'Show all',
    toggle,
  };
};
