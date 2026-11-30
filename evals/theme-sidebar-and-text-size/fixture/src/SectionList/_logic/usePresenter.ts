import { toggleSectionInStore, useOpenSectionIds } from '../_stores/sectionsStore/index';

const SECTIONS = [
  { id: 'account', title: 'Account', text: 'Your name and your picture.' },
  { id: 'privacy', title: 'Privacy', text: 'Who can see your profile.' },
];

export const usePresenter = () => {
  const openSectionIds = useOpenSectionIds();
  const rows = SECTIONS.map((section) => ({ ...section, isOpen: openSectionIds.includes(section.id) }));
  return { rows, toggle: toggleSectionInStore };
};
