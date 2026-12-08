import { usePresenter } from './_logic/usePresenter';

export const PriceList = () => {
  const { rows } = usePresenter();
  return (
    <table>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <td>{row.name}</td>
            <td>{row.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
