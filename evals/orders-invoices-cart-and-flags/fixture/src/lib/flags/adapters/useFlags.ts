import { useEffect, useState } from 'react';
import { getFlags } from '../../api';
import { pollWhileVisible } from '../../polling';

type Flags = { betaBanner: boolean } & Record<string, boolean>;

const EVERY_MS = 60_000;
const DEFAULT_FLAGS: Flags = { betaBanner: false };

// Asks for the flags, keeping the default of each flag the server does not name.
const loadFlags = async (): Promise<Flags> => ({ ...DEFAULT_FLAGS, ...(await getFlags()) });

export const useFlags = () => {
  const [flags, setFlags] = useState(DEFAULT_FLAGS);
  useEffect(() => pollWhileVisible({ load: loadFlags, everyMs: EVERY_MS, onResult: setFlags }), []);
  return flags;
};
