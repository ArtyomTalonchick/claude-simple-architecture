import dayjs from 'dayjs';

export const formatDay = (date: Date) => dayjs(date).format('YYYY-MM-DD');
