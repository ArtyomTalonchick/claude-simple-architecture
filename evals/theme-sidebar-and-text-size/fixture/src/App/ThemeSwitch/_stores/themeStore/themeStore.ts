import { createStore } from 'zustand/vanilla';

export type ThemeState = { isDark: boolean };

export const themeStore = createStore<ThemeState>()(() => ({ isDark: false }));
