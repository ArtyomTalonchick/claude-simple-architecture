import { clearFeedbackTextInStore, useFeedbackText } from '../../_stores/feedbackStore/index';

export const sendFeedback = async () => {
  const text = useFeedbackText();
  await fetch('/api/feedback', { method: 'POST', body: JSON.stringify({ text }) });
  clearFeedbackTextInStore();
};
