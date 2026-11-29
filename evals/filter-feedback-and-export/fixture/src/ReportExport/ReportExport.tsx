import { usePresenter } from './_logic/usePresenter';

export const ReportExport = () => {
  const { isLoading, onClick } = usePresenter();
  return (
    <button disabled={isLoading} onClick={onClick}>
      Export the report
    </button>
  );
};
