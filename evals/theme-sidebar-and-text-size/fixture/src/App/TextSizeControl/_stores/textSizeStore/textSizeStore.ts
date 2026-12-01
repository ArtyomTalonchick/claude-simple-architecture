import { createStore } from 'zustand/vanilla';

export type TextSizeState = { textSize: number };

export const textSizeStore = createStore<TextSizeState>()(() => ({ textSize: 16 }));
