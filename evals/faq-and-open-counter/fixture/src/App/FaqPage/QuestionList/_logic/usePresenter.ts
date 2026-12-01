import { toggleExpandedInStore, useExpandedIds } from '../../_stores/expandedStore/index';

const QUESTIONS = [
  { id: 'delivery', question: 'How long does delivery take?', answer: 'Two to four days.' },
  { id: 'returns', question: 'Can I return an item?', answer: 'Yes, within thirty days.' },
];

export const usePresenter = () => {
  const expandedIds = useExpandedIds();
  const rows = QUESTIONS.map((item) => ({ ...item, isOpen: expandedIds.includes(item.id) }));
  return { rows, toggle: toggleExpandedInStore };
};
