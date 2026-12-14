import { useState } from 'react';
import { getSelectedIds } from '../../_stores/selectionStore/index';
import { buildShareLink } from './_utils/buildShareLink';

export const usePresenter = () => {
  const [link, setLink] = useState<string | null>(null);
  // the link keeps the selection as it was at the click: a later change of the selection leaves it
  const makeLink = () => setLink(buildShareLink(getSelectedIds()));
  return { link, makeLink };
};
