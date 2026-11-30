import { toggleSelectedTagInStore, useSelectedTagIds } from '../../_stores/selectedTagsStore/index';

const TAGS = [
  { id: 'news', label: 'News' },
  { id: 'sport', label: 'Sport' },
  { id: 'music', label: 'Music' },
];

export const usePresenter = () => {
  const selectedTagIds = useSelectedTagIds();
  const rows = TAGS.map((tag) => ({ ...tag, isSelected: selectedTagIds.includes(tag.id) }));
  return { rows, toggle: toggleSelectedTagInStore };
};
