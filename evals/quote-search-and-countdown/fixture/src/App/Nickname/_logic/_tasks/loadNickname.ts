import { readStored } from '../../../../lib/storage';
import { capitalize } from '../../../../lib/tasks';

export const loadNickname = () => capitalize(readStored('nickname') ?? '');
