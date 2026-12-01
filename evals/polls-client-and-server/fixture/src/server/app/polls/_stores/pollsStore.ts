import type { Poll } from '../../../../shared/poll';

const polls = new Map<string, Poll>();

export const pollsStore = {
  list: () => [...polls.values()],
  get: (id: string) => polls.get(id),
  put: (poll: Poll) => {
    polls.set(poll.id, poll);
  },
};
