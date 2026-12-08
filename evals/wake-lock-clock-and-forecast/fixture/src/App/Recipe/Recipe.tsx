import { usePresenter } from './_logic/usePresenter';

export const Recipe = () => {
  const { steps, share } = usePresenter();
  return (
    <article>
      <ol>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <button onClick={share}>Share</button>
    </article>
  );
};
