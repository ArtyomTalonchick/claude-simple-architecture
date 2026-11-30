import { sendJson } from '../core/sendJson';
import { toTrial } from './toTrial';

export const postTrial = async () => {
  const answer = await sendJson('/api/trial', {});
  if (answer.status !== 201) throw new Error(`The trial was not started: ${answer.status}`);
  return toTrial(answer.body);
};
