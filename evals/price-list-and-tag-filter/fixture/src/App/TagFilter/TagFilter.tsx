import { usePresenter } from './_logic/usePresenter';

export const TagFilter = () => {
  const { tags, titles } = usePresenter();
  return (
    <section>
      {tags.map((tag) => (
        <label key={tag.name}>
          <input type="checkbox" checked={tag.isOn} onChange={tag.toggle} />
          {tag.label}
        </label>
      ))}
      <ul>
        {titles.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
    </section>
  );
};
