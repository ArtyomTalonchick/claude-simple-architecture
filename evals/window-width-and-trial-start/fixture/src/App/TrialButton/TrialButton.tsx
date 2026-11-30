import { usePresenter } from './_logic/usePresenter';

export const TrialButton = () => {
  const { note, isStarting, onStart } = usePresenter();
  return (
    <section>
      <button disabled={isStarting} onClick={onStart}>
        Start the trial
      </button>
      <p>{note}</p>
    </section>
  );
};
