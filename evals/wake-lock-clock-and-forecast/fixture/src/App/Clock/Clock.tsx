import styles from './Clock.module.css';
import { usePresenter } from './_logic/usePresenter';

export const Clock = () => {
  const { time, temperature } = usePresenter();
  return (
    <div className={styles.clock}>
      <span className={styles.time}>{time}</span>
      <span>{temperature}</span>
    </div>
  );
};
