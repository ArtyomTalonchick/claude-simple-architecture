import { useState, type ChangeEvent } from 'react';
import { eventSchema } from '../eventSchema';
import { areGuestsValid } from './areGuestsValid';
import { canSaveDraft } from './canSaveDraft';
import { toSeats } from './toSeats';

export const usePresenter = () => {
  const [title, setTitle] = useState('');
  const [seats, setSeats] = useState('');
  const [guests, setGuests] = useState('');
  const draft = { title, seats: toSeats(seats) };
  const hasValidGuests = areGuestsValid(guests);
  const onTitleChange = (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value);
  const onSeatsChange = (event: ChangeEvent<HTMLInputElement>) => setSeats(event.target.value);
  const onGuestsChange = (event: ChangeEvent<HTMLInputElement>) => setGuests(event.target.value);
  return {
    title,
    seats,
    guests,
    canSave: canSaveDraft(draft),
    isValid: eventSchema.safeParse(draft).success && hasValidGuests,
    guestsHint: hasValidGuests ? '' : 'Separate the emails with commas',
    onTitleChange,
    onSeatsChange,
    onGuestsChange,
  };
};
