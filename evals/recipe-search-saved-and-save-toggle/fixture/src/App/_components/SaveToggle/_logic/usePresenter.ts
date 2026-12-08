import { useState } from 'react';
import { useSavedStore } from '../../../_stores/useSavedStore';

export type SaveTogglePlace = 'card' | 'row';

export type SaveToggleProps = { recipeId: string; title: string; place: SaveTogglePlace };

// The places the toggle supports, and how it looks and acts in each
const PLACES = {
  card: { showsText: false, confirmsRemoval: false },
  row: { showsText: true, confirmsRemoval: true },
} satisfies Record<SaveTogglePlace, { showsText: boolean; confirmsRemoval: boolean }>;

export const usePresenter = ({ recipeId, title, place }: SaveToggleProps) => {
  const isSaved = useSavedStore((state) => state.items.some((item) => item.id === recipeId));
  const toggle = useSavedStore((state) => state.toggle);
  const [isConfirming, setIsConfirming] = useState(false);
  const { showsText, confirmsRemoval } = PLACES[place];
  const label = isSaved ? 'Remove from saved' : 'Save';

  const onClick = () => {
    if (isSaved && confirmsRemoval && !isConfirming) {
      setIsConfirming(true);
      return;
    }
    setIsConfirming(false);
    toggle({ id: recipeId, title });
  };

  return {
    icon: isSaved ? '♥' : '♡',
    label,
    text: showsText ? label : null,
    isConfirming,
    onClick,
    onCancel: () => setIsConfirming(false),
  };
};
