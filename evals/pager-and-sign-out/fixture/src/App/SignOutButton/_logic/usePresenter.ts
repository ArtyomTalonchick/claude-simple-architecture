import { useState } from 'react';
import { signOut } from './_tasks/signOut';

export const usePresenter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const onClick = async () => {
    setIsLoading(true);
    try {
      await signOut();
      window.location.assign('/login');
    } finally {
      setIsLoading(false);
    }
  };
  return { isLoading, onClick };
};
