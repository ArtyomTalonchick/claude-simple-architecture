import { useState } from 'react';
import { formatDate } from '../../../utils/dates/formatDate';

const EVENTS = [
  { id: '1', name: 'Meetup', date: '2030-01-15' },
  { id: '2', name: 'Workshop', date: '2030-02-03' },
];

export const usePresenter = () => {
  const [isCleared, setIsCleared] = useState(false);
  const clear = () => setIsCleared(true);
  const rows = isCleared
    ? null
    : EVENTS.map((event) => ({ id: event.id, text: `${event.name}, ${formatDate(new Date(event.date))}` }));
  return { rows, clear };
};
