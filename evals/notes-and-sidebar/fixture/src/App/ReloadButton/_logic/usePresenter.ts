import { useState } from 'react';
import { loadNotes } from '../../../tasks/loadNotes';

export const usePresenter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const onClick = async () => {
    setIsLoading(true);
    try {
      await loadNotes();
    } finally {
      setIsLoading(false);
    }
  };
  return { isLoading, onClick };
};
