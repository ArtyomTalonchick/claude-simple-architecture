import { useStore } from 'zustand';
import { textSizeStore, type TextSizeState } from './textSizeStore';

const textSize = (state: TextSizeState) => state.textSize;
export const getTextSize = () => textSize(textSizeStore.getState());
export const useTextSize = () => useStore(textSizeStore, (state) => state.textSize);
