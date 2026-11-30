import { Button } from '../base/kit/Button/Button';
import { usePresenter } from './_code/usePresenter';

export const ReportButton = () => {
  const { isSending, onClick } = usePresenter();
  return <Button label="Send report" isDisabled={isSending} onClick={onClick} />;
};
