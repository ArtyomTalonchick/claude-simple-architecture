import { usePresenter } from './_logic/usePresenter';

export const CommentField = () => {
  const { comment, hint, isValid, onChange } = usePresenter();
  return (
    <label>
      Comment
      <textarea value={comment} aria-invalid={!isValid} onChange={onChange} />
      <small>{hint}</small>
    </label>
  );
};
