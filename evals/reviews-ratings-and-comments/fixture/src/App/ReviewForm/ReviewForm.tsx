import { usePresenter } from './_logic/usePresenter';

type Props = { productId: string };

export const ReviewForm = ({ productId }: Props) => {
  const { stars, text, isSending, changeStars, changeText, send } = usePresenter(productId);
  return (
    <section>
      <select value={stars} onChange={changeStars}>
        {[1, 2, 3, 4, 5].map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>
      <textarea value={text} onChange={changeText} />
      <button disabled={isSending} onClick={send}>
        Post review
      </button>
    </section>
  );
};
