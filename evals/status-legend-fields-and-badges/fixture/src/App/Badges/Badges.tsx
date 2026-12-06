import { usePresenter } from './_logic/usePresenter';

export const Badges = () => {
  const { texts } = usePresenter();
  return (
    <ul>
      {texts.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );
};
