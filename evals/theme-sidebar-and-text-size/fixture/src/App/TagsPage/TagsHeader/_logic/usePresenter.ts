import { clearSelectedTagsInStore, useTagsHeaderTitle } from '../../_stores/selectedTagsStore/index';

export const usePresenter = () => {
  const title = useTagsHeaderTitle();
  return { title, clear: clearSelectedTagsInStore };
};
