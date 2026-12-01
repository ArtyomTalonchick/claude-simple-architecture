export type PaginationProps = { onPrevious: () => void; onNext: () => void };

export const Pagination = ({ onPrevious, onNext }: PaginationProps) => (
  <nav>
    <button type="button" onClick={onPrevious}>
      Previous page
    </button>
    <button type="button" onClick={onNext}>
      Next page
    </button>
  </nav>
);
