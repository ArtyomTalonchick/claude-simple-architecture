import { useState } from 'react';
import { PAGE_SIZE } from '../constants';
import { exportBooks } from './_tasks/exportBooks';

export const usePresenter = () => {
  const [isExporting, setIsExporting] = useState(false);
  const onExport = async () => {
    setIsExporting(true);
    try {
      await exportBooks();
    } finally {
      setIsExporting(false);
    }
  };
  return { hint: `The first ${PAGE_SIZE} books are shown`, isExporting, onExport };
};
