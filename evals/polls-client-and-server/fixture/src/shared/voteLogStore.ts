const pollIds: string[] = [];

export const voteLogStore = {
  list: () => [...pollIds],
  add: (pollId: string) => {
    pollIds.push(pollId);
  },
  clear: () => {
    pollIds.length = 0;
  },
};
