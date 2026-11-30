import { readStored } from '../../../lib/tasks/readStored';

export const loadNickname = () => readStored('nickname') ?? '';
