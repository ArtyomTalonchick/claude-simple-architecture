import type { SignInBody } from '../../../../shared/signInSchema';

export const signIn = async (body: SignInBody) => {
  const response = await fetch('/api/sessions', { method: 'POST', body: JSON.stringify(body) });
  return response.ok;
};
