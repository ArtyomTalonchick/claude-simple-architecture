import { usePresenter } from './_logic/usePresenter';

export const ResultsHeader = () => {
  const { title } = usePresenter();
  return <h2>{title}</h2>;
};
