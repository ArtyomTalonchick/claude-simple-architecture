import { useState } from 'react';

export const useItemIndex = (items: string[]) => {
  const [index, setIndex] = useState(0);
  const [shownItems, setShownItems] = useState(items);
  if (items !== shownItems) {
    setShownItems(items);
    setIndex(0);
  }
  return { index, setIndex };
};
