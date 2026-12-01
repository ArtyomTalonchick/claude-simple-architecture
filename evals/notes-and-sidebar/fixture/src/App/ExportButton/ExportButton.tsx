import { usePresenter } from './_logic/usePresenter';

export const ExportButton = () => {
  const { isLoading, onClick } = usePresenter();
  return (
    <button disabled={isLoading} onClick={onClick}>
      Export the notes
    </button>
  );
};
