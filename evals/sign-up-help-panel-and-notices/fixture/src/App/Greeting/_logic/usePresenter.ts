import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { showToast } from '../../../ui-kit/toasts/showToast';

export const usePresenter = () => {
  const { t } = useTranslation();
  const [visitCount, setVisitCount] = useState(1);
  const onGreet = () => {
    setVisitCount((count) => count + 1);
    showToast(t('greeting.hello'));
  };
  return { visitCount, onGreet };
};
