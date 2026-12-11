import { useTagSelection } from './useTagSelection';
import { matchTags } from './_utils/matchTags/matchTags';
import { toTagLabel } from './_utils/toTagLabel';

const BOOKS = [
  { title: 'Dune', tags: ['Sci-fi', 'Classics'] },
  { title: 'Emma', tags: ['Classics'] },
  { title: 'Neuromancer', tags: ['Sci-fi'] },
];
const TAGS = ['Sci-fi', 'Classics'];

export const usePresenter = () => {
  const { selected, toggle } = useTagSelection();
  return {
    tags: TAGS.map((tag) => ({
      name: tag,
      label: toTagLabel(tag, BOOKS.filter((book) => matchTags(book.tags, [tag])).length),
      isOn: selected.includes(tag),
      toggle: () => toggle(tag),
    })),
    titles: BOOKS.filter((book) => matchTags(book.tags, selected)).map((book) => book.title),
  };
};
