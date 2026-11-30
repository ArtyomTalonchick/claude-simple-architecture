import { useState } from 'react';
import { startTrial } from './_tasks/startTrial';

export const usePresenter = () => {
  const [endsOn, setEndsOn] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const onStart = async () => {
    setIsStarting(true);
    try {
      const trial = await startTrial();
      setEndsOn(trial.endsOn);
    } finally {
      setIsStarting(false);
    }
  };
  return { note: endsOn ? `The trial ends on ${endsOn}` : 'No trial yet', isStarting, onStart };
};
