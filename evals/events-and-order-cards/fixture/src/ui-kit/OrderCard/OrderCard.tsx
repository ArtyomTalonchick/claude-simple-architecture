export type OrderCardProps = { number: string; total: string };

export const OrderCard = ({ number, total }: OrderCardProps) => (
  <article>
    <h3>{number}</h3>
    <p>{total}</p>
  </article>
);
