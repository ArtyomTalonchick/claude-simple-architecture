import { useTranslation } from 'react-i18next';
import { usePresenter } from './_logic/usePresenter';

export const Greeting = () => {
  const { t } = useTranslation();
  const { visitCount, onGreet } = usePresenter();
  return (
    <header>
      <h1>{t('greeting.title')}</h1>
      <p>{t('greeting.visits', { count: visitCount })}</p>
      <button onClick={onGreet}>{t('greeting.button')}</button>
    </header>
  );
};
