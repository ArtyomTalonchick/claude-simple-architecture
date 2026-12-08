import { usePresenter } from './_logic/usePresenter';

export const TagCloud = () => {
  const { tags } = usePresenter();
  return (
    <ul>
      {tags.map((tag) => (
        <li key={tag.name}>
          {tag.name} <b>{tag.count}</b>
        </li>
      ))}
    </ul>
  );
};
