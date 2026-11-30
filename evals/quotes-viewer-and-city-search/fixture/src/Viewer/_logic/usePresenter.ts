import { useState } from 'react';
import { waitForResize } from './waitForResize';

const RESIZE_TIMEOUT = 500;

export const usePresenter = () => {
  const [width, setWidth] = useState(() => window.innerWidth);
  const expand = async () => {
    await document.documentElement.requestFullscreen();
    await waitForResize(RESIZE_TIMEOUT);
    setWidth(window.innerWidth);
  };
  return { widthLabel: `${width} px wide`, expand };
};
