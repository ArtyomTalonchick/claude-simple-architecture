import type { Poll } from './poll';

export const isOpenPoll = (poll: Poll, now: number) => poll.closesAt > now;
