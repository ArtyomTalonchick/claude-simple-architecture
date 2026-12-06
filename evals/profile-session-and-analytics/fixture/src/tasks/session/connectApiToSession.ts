import { configureApiSession } from '../../lib/api';
import { readAccessToken } from './readAccessToken';
import { refreshSession } from './refreshSession';

export const connectApiToSession = () => configureApiSession({ readAccessToken, refreshSession });
