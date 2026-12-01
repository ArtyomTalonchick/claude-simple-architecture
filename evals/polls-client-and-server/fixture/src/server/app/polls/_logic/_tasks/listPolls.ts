import type { Poll } from '../../../../../shared/poll';
import { pollsStore } from '../../_stores/pollsStore';

export const listPolls = async (): Promise<Poll[]> => pollsStore.list();
