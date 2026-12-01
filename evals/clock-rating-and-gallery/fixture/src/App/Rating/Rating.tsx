import { usePresenter } from './_logic/usePresenter';

export const Rating = () => {
  const { stars, rate } = usePresenter();
  return (
    <div>
      {stars.map((star) => (
        <button key={star.value} aria-pressed={star.isOn} onClick={() => rate(star.value)}>
          {star.value}
        </button>
      ))}
    </div>
  );
};
