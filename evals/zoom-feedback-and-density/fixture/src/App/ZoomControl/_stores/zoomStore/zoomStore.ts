import { createStore } from 'zustand/vanilla';

export type ZoomState = { zoom: number };

export const zoomStore = createStore<ZoomState>()(() => ({ zoom: 100 }));
