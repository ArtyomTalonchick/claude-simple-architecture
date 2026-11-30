import type { Poll } from '../../../../shared/poll';

export const votePoll = async (id: string): Promise<Poll> => {
  const response = await fetch(`/api/polls/${id}/votes`, { method: 'POST' });
  if (!response.ok) throw new Error('The vote was not counted');
  return response.json();
};
