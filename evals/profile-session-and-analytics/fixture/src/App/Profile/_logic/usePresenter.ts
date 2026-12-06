import { useState } from 'react';
import { loadProfile } from './_tasks/loadProfile';

export const usePresenter = () => {
  const [name, setName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const onShow = async () => {
    setIsLoading(true);
    try {
      const profile = await loadProfile();
      setName(profile.name);
    } finally {
      setIsLoading(false);
    }
  };
  return { title: name ?? 'No profile shown', isLoading, onShow };
};
