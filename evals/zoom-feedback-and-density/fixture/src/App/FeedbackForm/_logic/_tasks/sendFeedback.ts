import { postFeedback } from '../../../../lib/api';
import { clearFeedbackTextInStore, useFeedbackText } from '../../_stores/feedbackStore/index';

export const sendFeedback = async () => {
  const text = useFeedbackText();
  await postFeedback(text);
  clearFeedbackTextInStore();
};
