import { usePresenter, type ReviewProps } from './_logic/usePresenter';

export type { ReviewProps } from './_logic/usePresenter';

export const Review = (props: ReviewProps) => {
  const { author, stars } = usePresenter(props);
  return (
    <p>
      {author}: {stars}
    </p>
  );
};
