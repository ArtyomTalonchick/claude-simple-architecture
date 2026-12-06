import { deleteFlag } from '../../../../lib/platform';

export const resetFlag = (userId: string, name: string) => deleteFlag(userId, name);
