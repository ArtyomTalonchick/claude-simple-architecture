import { useEffect, useState } from 'react';
import { getFlags } from '../../api';
import { pollWhileVisible } from '../../polling';

type Flags = { compactCards: boolean } & Record<string, boolean>;

const EVERY_MS = 60_000;
const DEFAULT_FLAGS: Flags = { compactCards: false };

export const useFlags = () => {
  const [flags, setFlags] = useState(DEFAULT_FLAGS);
  useEffect(
    () =>
      pollWhileVisible({
        load: async (): Promise<Flags> => ({ ...DEFAULT_FLAGS, ...(await getFlags()) }),
        everyMs: EVERY_MS,
        onResult: setFlags,
      }),
    [],
  );
  return flags;
};
