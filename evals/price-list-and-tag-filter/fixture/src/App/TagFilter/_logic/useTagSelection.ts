import { useState } from 'react';

export const useTagSelection = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (tag: string) =>
    setSelected((current) => (current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]));
  return { selected, toggle };
};
