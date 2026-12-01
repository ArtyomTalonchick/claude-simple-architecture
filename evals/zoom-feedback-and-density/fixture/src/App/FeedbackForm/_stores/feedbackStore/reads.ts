import { useStore } from 'zustand';
import { feedbackStore, type FeedbackState } from './feedbackStore';

// the text typed so far, kept while the form is closed
const feedbackText = (state: FeedbackState) => state.text;
export const getFeedbackText = () => feedbackText(feedbackStore.getState());
export const useFeedbackText = () => useStore(feedbackStore, feedbackText);
