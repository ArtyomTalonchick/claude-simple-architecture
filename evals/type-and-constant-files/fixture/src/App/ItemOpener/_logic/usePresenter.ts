import { useState } from 'react';
import { openItem } from './openItem';

type OpenOptions = Parameters<typeof openItem>[1];

export const usePresenter = () => {
  const [inNewTab, setInNewTab] = useState(false);
  const toggleNewTab = () => setInNewTab(!inNewTab);
  const open = () => {
    const options: OpenOptions = { inNewTab };
    openItem('/items/1', options);
  };
  return { inNewTab, toggleNewTab, open };
};
