import { postSession } from '../../../../lib/api';
import { useSessionStore } from '../../../_stores/useSessionStore';

export const signIn = async (name: string) => {
  const user = await postSession(name);
  useSessionStore.setState({ user });
};
