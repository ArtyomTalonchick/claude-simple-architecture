import { usePresenter } from './_logic/usePresenter';

type Props = { productId: string };

export const CommentBox = ({ productId }: Props) => {
  const { text, isSending, changeText, send } = usePresenter(productId);
  return (
    <section>
      <textarea value={text} onChange={changeText} />
      <button disabled={isSending} onClick={send}>
        Comment
      </button>
    </section>
  );
};
