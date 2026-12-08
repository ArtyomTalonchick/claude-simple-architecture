import { usePresenter } from './_logic/usePresenter';

export const ReviewList = () => {
  const { reviews, toggleLabel, toggle } = usePresenter();
  return (
    <section>
      <ul>
        {reviews.map((review) => (
          <li key={review}>{review}</li>
        ))}
      </ul>
      <button onClick={toggle}>{toggleLabel}</button>
    </section>
  );
};
