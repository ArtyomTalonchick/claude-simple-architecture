import { useEffect, useState } from 'react';
import { getFlags } from '../../api';
import { poll } from '../core/poll';

const EVERY_MS = 60_000;

export const useFlag = (name: string) => {
  const [isOn, setIsOn] = useState(false);
  useEffect(() => poll(getFlags, EVERY_MS, (flags) => setIsOn(flags[name] ?? false)), [name]);
  return isOn;
};
