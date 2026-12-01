import { useState } from 'react';
import { sendReport } from './_tasks/sendReport';

const VISITS = [12, 18, 9, 21, 15];

export const usePresenter = () => {
  const [isSending, setIsSending] = useState(false);
  const [hasError, setHasError] = useState(false);
  const send = async () => {
    setIsSending(true);
    setHasError(false);
    try {
      await sendReport(VISITS);
    } catch {
      setHasError(true);
    } finally {
      setIsSending(false);
    }
  };
  return { isSending, hasError, send };
};
