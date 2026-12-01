import { useState } from 'react';
import { exportNotes } from '../../../tasks/exportNotes';

export const usePresenter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const onClick = async () => {
    setIsLoading(true);
    try {
      await exportNotes();
    } finally {
      setIsLoading(false);
    }
  };
  return { isLoading, onClick };
};
