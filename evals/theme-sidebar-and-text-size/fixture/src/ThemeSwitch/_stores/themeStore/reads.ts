import { useStore } from 'zustand';
import { themeStore, type ThemeState } from './themeStore';

const isDarkTheme = (state: ThemeState) => state.isDark;
export const getIsDarkTheme = () => isDarkTheme(themeStore.getState());
export const useIsDarkTheme = () => useStore(themeStore, isDarkTheme);
