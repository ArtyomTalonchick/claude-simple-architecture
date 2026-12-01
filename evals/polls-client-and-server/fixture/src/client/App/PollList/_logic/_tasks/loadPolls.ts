import { listPolls } from '../../../../../server/app/polls/_logic/_tasks/listPolls';
import type { Poll } from '../../../../../shared/poll';

export const loadPolls = async (): Promise<Poll[]> => {
  const polls = await listPolls();
  return [...polls].sort((a, b) => a.closesAt - b.closesAt);
};
