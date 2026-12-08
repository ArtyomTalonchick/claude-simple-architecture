import { usePresenter } from './_logic/usePresenter';

type Props = { productId: string };

export const RatingPanel = ({ productId }: Props) => {
  const { rows } = usePresenter(productId);
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.key}>
          {row.label}: {row.percent}
        </li>
      ))}
    </ul>
  );
};
