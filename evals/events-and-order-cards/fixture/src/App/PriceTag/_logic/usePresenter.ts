import { LOCALE } from '../../constants';

const PRICE = 1999.5;

export const usePresenter = () => ({ price: PRICE.toLocaleString(LOCALE, { minimumFractionDigits: 2 }) });
