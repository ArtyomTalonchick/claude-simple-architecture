import { usePresenter } from './_logic/usePresenter';

export const StatusLegend = () => {
  const { swatches, label, color, next } = usePresenter();
  return (
    <section>
      <ul>
        {swatches.map((swatch) => (
          <li key={swatch.name} style={{ color: swatch.color }}>
            {swatch.name}
          </li>
        ))}
      </ul>
      <button style={{ color }} onClick={next}>
        {label}
      </button>
    </section>
  );
};
