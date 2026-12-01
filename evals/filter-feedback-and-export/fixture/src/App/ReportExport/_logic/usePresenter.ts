import { useState } from 'react';
import { exportReport } from './_tasks/exportReport';

export const usePresenter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const onClick = async () => {
    setIsLoading(true);
    try {
      await exportReport();
    } finally {
      setIsLoading(false);
    }
  };
  return { isLoading, onClick };
};
