import { useState } from 'react';
import { STATUS_COLORS, type StatusName } from '../constants';
import { swatches } from './_utils/swatches';

export const usePresenter = () => {
  const [selected, setSelected] = useState<StatusName>('open');
  const next = () => setSelected(selected === 'open' ? 'blocked' : selected === 'blocked' ? 'closed' : 'open');
  return { swatches: swatches(), label: selected.toUpperCase(), color: STATUS_COLORS[selected], next };
};
