import { useSelectionStore } from '../../_stores/useSelectionStore';

export const usePresenter = () => {
  const selectedTitle = useSelectionStore((state) => state.selectedTitle);
  return { text: selectedTitle ? `Selected: ${selectedTitle}` : 'Nothing is selected' };
};
