import { request } from '../core/request';

type RawFlag = { name: string; on: boolean };

export const getFlags = async () => {
  const answer = await request('/api/flags');
  if (answer.status !== 200) throw new Error(`The flags were not loaded: ${answer.status}`);
  const flags: Record<string, boolean> = {};
  for (const flag of answer.body as RawFlag[]) flags[flag.name] = flag.on;
  return flags;
};
