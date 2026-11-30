import { useTranslation } from 'react-i18next';
import { usePresenter } from './_logic/usePresenter';

export const HelpPanel = () => {
  const { t } = useTranslation();
  const { isOpen, toggleKey, onToggle } = usePresenter();
  return (
    <aside>
      <button onClick={onToggle}>{t(`help.toggle.${toggleKey}`)}</button>
      {isOpen && <p>{t('help.text')}</p>}
    </aside>
  );
};
