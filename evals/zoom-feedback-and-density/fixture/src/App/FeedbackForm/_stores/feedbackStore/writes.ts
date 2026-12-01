import { feedbackStore } from './feedbackStore';

export const setFeedbackTextInStore = (text: string) => feedbackStore.setState({ text });

export const clearFeedbackTextInStore = () => feedbackStore.setState({ text: '' });
