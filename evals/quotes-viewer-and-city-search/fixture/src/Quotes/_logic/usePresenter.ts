import { useState } from 'react';

type Topic = 'work' | 'rest';

const QUOTES = {
  work: ['Start small.', 'Finish what you start.', 'Measure twice, cut once.'],
  rest: ['Sleep on it.', 'Take the long way home.'],
} satisfies Record<Topic, string[]>;

export const usePresenter = () => {
  const [topic, setTopic] = useState<Topic>('work');
  return { quotes: QUOTES[topic], select: setTopic };
};
