import { Card } from '../../ui-kit/Card/Card';
import styles from './Battery.module.css';
import { usePresenter } from './_logic/usePresenter';

export const Battery = () => {
  const { status, label } = usePresenter();
  return (
    <div className={styles.battery}>
      <Card title="Battery" status={status}>
        {label}
      </Card>
    </div>
  );
};
