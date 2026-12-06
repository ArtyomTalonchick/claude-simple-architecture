import { useEffect, useState } from 'react';
import { getFlags } from '../../api';
import { isShallowEqual } from '../core/isShallowEqual';
import { pollWhileVisible } from '../core/pollWhileVisible';

const EVERY_MS = 60_000;

export const useFlags = () => {
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  useEffect(
    () =>
      pollWhileVisible(getFlags, EVERY_MS, (next) =>
        setFlags((current) => (isShallowEqual(current, next) ? current : next)),
      ),
    [],
  );
  return flags;
};
