import { formatDay } from '../../../admin-utils/dates/formatDay';

const STOCK = { name: 'Tea', checkedAt: new Date(2024, 0, 15) };

export const usePresenter = () => ({ name: STOCK.name, checkedOn: formatDay(STOCK.checkedAt) });
