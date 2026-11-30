import { usePresenter } from './_logic/usePresenter';

export const ShareLink = () => {
  const { link, makeLink } = usePresenter();
  return (
    <section>
      <button onClick={makeLink}>Make a link to the selected photos</button>
      {link && <p>{link}</p>}
    </section>
  );
};
