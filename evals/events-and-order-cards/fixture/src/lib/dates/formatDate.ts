import dayjs from 'dayjs';
import { LOCALE } from '../../App/constants';

export const formatDate = (date: Date) => dayjs(date).locale(LOCALE).format('D MMMM');
