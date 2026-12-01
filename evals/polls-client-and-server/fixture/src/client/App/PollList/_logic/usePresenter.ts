import { useEffect, useState } from 'react';
import { formatVotes } from '../../../../shared/formatVotes';
import { isOpenPoll } from '../../../../shared/isOpenPoll';
import type { Poll } from '../../../../shared/poll';
import { loadPolls } from './_tasks/loadPolls';
import { votePoll } from './_tasks/votePoll';

export const usePresenter = () => {
  const [polls, setPolls] = useState<Poll[]>([]);
  useEffect(() => {
    loadPolls().then(setPolls);
  }, []);
  const vote = async (id: string) => {
    const voted = await votePoll(id);
    setPolls((current) => current.map((poll) => (poll.id === voted.id ? voted : poll)));
  };
  const now = Date.now();
  const rows = polls.map((poll) => ({
    id: poll.id,
    title: poll.title,
    votes: formatVotes(poll.votes),
    isClosed: !isOpenPoll(poll, now),
  }));
  return { rows, vote };
};
