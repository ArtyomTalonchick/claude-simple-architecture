import { themeStore } from './themeStore';

export const toggleThemeInStore = () => themeStore.setState((state) => ({ isDark: !state.isDark }));
