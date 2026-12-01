import type { OpenItemOptions } from '../types';

export const openItem = (url: string, options: OpenItemOptions) => {
  window.open(url, options.inNewTab ? '_blank' : '_self');
};
