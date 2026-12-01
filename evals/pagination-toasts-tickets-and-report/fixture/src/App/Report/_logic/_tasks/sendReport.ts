import { postReport } from '../../../../lib/api';
import { toReportHeader } from './toReportHeader';
import { toReportLine } from './toReportLine';

export const sendReport = async (visits: number[]) => {
  const lines = [toReportHeader(visits.length), ...visits.map(toReportLine)];
  const isAccepted = await postReport(lines.join('\n'));
  if (!isAccepted) throw new Error('The report was not accepted');
};
