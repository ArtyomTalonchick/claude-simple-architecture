import type { Flag } from '../../../../types/flag';
import type { SaveFlag } from '../../types';

export type FlagSwitchProps = { flag: Flag; onSave: SaveFlag };

export const usePresenter = ({ flag, onSave }: FlagSwitchProps) => ({
  label: flag.name,
  checked: flag.value === 'on',
  onToggle: () => onSave(flag.id, flag.value === 'on' ? 'off' : 'on'),
});
