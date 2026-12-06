import { useState } from 'react';
import type { Flag } from '../../../../types/flag';
import type { SaveFlag } from '../../types';

export type FlagTextProps = { flag: Flag; onSave: SaveFlag };

export const usePresenter = ({ flag, onSave }: FlagTextProps) => {
  const [draft, setDraft] = useState(flag.value);
  return {
    label: flag.name,
    draft,
    onDraftChange: setDraft,
    onSubmit: () => onSave(flag.id, draft),
  };
};
