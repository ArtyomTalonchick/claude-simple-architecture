import { Card } from '../../ui-kit/Card/Card';
import { usePresenter } from './_logic/usePresenter';

export const Storage = () => {
  const { status, label } = usePresenter();
  return (
    <Card title="Storage" status={status}>
      {label}
    </Card>
  );
};
