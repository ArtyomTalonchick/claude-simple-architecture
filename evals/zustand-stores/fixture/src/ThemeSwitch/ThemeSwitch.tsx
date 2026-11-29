import { usePresenter } from './_logic/usePresenter';
import { useThemeStore } from './_stores/useThemeStore';

export const ThemeSwitch = () => {
  const isDark = useThemeStore((state) => state.isDark);
  const { toggle } = usePresenter();
  return (
    <section>
      {isDark && <span>Dark</span>}
      <button onClick={toggle}>Switch theme</button>
    </section>
  );
};
