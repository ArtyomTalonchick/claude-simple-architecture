import type { ReactNode } from 'react';
import styles from './Card.module.css';

export type CardStatus = 'dim' | 'warning' | 'critical';

export type CardProps = { title: string; status: CardStatus; children: ReactNode };

export const Card = ({ title, status, children }: CardProps) => (
  <section className={styles.card} data-status={status}>
    <h2>{title}</h2>
    {children}
  </section>
);
