import { formatPercent, sortByDate } from './_utils/helpers';

const REPORTS = [
  { id: 'march', date: '2026-03-01', share: 0.4 },
  { id: 'january', date: '2026-01-01', share: 0.25 },
];

export const usePresenter = () => ({
  rows: sortByDate(REPORTS).map((report) => ({ id: report.id, date: report.date, share: formatPercent(report.share) })),
});
