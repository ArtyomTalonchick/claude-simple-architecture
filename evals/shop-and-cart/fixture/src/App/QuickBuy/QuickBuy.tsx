import { Button } from '../../lib/ui-kit/Button/Button';
import { usePresenter } from './_logic/usePresenter';

export const QuickBuy = () => {
  const { label, isLoading, onClick } = usePresenter();
  return <Button label={label} isDisabled={isLoading} onClick={onClick} />;
};
