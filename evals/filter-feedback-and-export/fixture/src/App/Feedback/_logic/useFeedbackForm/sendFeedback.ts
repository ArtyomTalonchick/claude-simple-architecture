import { postFeedback } from '../../../../lib/api';

export const sendFeedback = (text: string) => postFeedback(text);
