import { toCsvRow } from '../toCsvRow';

export const exportReport = async () => {
  const response = await fetch('/api/report');
  const rows: string[][] = await response.json();
  const csv = rows.map(toCsvRow).join('\n');
  await fetch('/api/exports', { method: 'POST', body: csv });
};
