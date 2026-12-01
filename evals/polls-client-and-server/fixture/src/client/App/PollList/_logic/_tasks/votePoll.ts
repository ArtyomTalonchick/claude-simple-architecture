import { postVote } from '../../../../lib/api';

export const votePoll = async (id: string) => {
  const poll = await postVote(id);
  if (!poll) throw new Error('The vote was not counted');
  return poll;
};
