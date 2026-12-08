import { LOCALE } from '../../App/constants';

export const formatDate = (date: Date) => date.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long' });
