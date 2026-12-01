import { isOpenPoll } from '../../../../../shared/isOpenPoll';
import type { Poll } from '../../../../../shared/poll';
import { pollsStore } from '../../_stores/pollsStore';

export const addVote = async (id: string): Promise<Poll | null> => {
  const poll = pollsStore.get(id);
  if (!poll || !isOpenPoll(poll, Date.now())) return null;
  const voted = { ...poll, votes: poll.votes + 1 };
  pollsStore.put(voted);
  return voted;
};
