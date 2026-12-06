import { useEffect, useState } from 'react';
import { watchHash } from '../core/watchHash';

export const useHashParam = (name: string) => {
  const [hash, setHash] = useState('');
  useEffect(() => watchHash(setHash), []);
  return new URLSearchParams(hash.slice(1)).get(name) ?? '';
};
