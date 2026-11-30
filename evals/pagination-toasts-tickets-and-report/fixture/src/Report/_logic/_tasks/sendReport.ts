import { toReportHeader } from './toReportHeader';
import { toReportLine } from './toReportLine';

export const sendReport = async (visits: number[]) => {
  const lines = [toReportHeader(visits.length), ...visits.map(toReportLine)];
  const response = await fetch('/api/reports', { method: 'POST', body: lines.join('\n') });
  if (!response.ok) throw new Error('The report was not accepted');
};
