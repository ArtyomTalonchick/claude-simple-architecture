import { createStore } from 'zustand/vanilla';

export type FeedbackState = { text: string };

export const feedbackStore = createStore<FeedbackState>()(() => ({ text: '' }));
