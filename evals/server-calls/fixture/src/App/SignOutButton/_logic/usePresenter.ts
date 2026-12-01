import { useState } from 'react';
import { signOut } from './_tasks/signOut';

export const usePresenter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const onClick = async () => {
    setIsLoading(true);
    try {
      await signOut();
    } finally {
      setIsLoading(false);
    }
  };
  return { isLoading, onClick };
};
