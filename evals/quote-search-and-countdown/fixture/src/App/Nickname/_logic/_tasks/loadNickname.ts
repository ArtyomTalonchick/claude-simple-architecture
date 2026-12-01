import { readStored } from '../../../../lib/storage';
import { capitalize } from '../../../../utils/tasks/capitalize';

export const loadNickname = () => capitalize(readStored('nickname') ?? '');
