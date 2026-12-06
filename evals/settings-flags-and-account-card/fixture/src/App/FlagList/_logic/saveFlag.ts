import { showToast } from '../../../ui-kit/toasts/showToast';
import type { SaveFlag } from '../types';
import { updateFlag } from './_tasks/updateFlag';

export const saveFlag: SaveFlag = async (id, value) => {
  try {
    await updateFlag(id, value);
  } catch {
    showToast('The setting was not saved');
  }
};
