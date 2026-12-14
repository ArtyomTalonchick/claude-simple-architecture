import { getReportRows, postExport } from '../../../../lib/api';
import { toCsvRow } from '../_utils/toCsvRow';

export const exportReport = async () => {
  const rows = await getReportRows();
  await postExport(rows.map(toCsvRow).join('\n'));
};
