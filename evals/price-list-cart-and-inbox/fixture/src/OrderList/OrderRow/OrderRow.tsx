import { usePresenter, type OrderRowProps } from './_logic/usePresenter';

export type { OrderRowProps } from './_logic/usePresenter';

export const OrderRow = (props: OrderRowProps) => {
  const { label } = usePresenter(props);
  return <li>{label}</li>;
};
