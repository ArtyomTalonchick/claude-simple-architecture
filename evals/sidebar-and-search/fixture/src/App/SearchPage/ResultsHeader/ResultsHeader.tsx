import { usePresenter } from './_logic/usePresenter';

export const ResultsHeader = () => {
  const { title } = usePresenter();
  return <header>{title && <h2>{title}</h2>}</header>;
};
