import { usePresenter } from './_logic/usePresenter';

export const EventForm = () => {
  const { title, seats, guests, canSave, isValid, guestsHint, onTitleChange, onSeatsChange, onGuestsChange } =
    usePresenter();
  return (
    <form>
      <input value={title} onChange={onTitleChange} />
      <input value={seats} inputMode="numeric" onChange={onSeatsChange} />
      <input value={guests} onChange={onGuestsChange} />
      <small>{guestsHint}</small>
      <button type="button" disabled={!canSave}>Save draft</button>
      <button type="submit" disabled={!isValid}>Create</button>
    </form>
  );
};
