import { Chip } from '../_components/Chip/Chip';

const TAGS = ['news', 'sport', 'music'];

export const TagList = () => (
  <ul>
    {TAGS.map((tag) => (
      <li key={tag}>
        <Chip label={tag} />
      </li>
    ))}
  </ul>
);
