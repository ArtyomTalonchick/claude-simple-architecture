import { useState } from 'react';
import { sendReport } from '../../../actions/reports/sendReport';

export const usePresenter = () => {
  const [isSending, setIsSending] = useState(false);
  const onClick = async () => {
    setIsSending(true);
    try {
      await sendReport();
    } finally {
      setIsSending(false);
    }
  };
  return { isSending, onClick };
};
