import { putFlag } from '../../../../lib/platform';

export const setFlag = (userId: string, name: string, value: string) => putFlag(userId, name, value);
