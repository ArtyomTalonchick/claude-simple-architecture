import { useDraftsStore } from './useDraftsStore';

export const usePresenter = () => {
  const drafts = useDraftsStore((state) => state.drafts);
  const remove = useDraftsStore((state) => state.remove);
  return { drafts, remove };
};
