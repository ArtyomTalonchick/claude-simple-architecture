import type { SignInBody } from '../../../../shared/signInSchema';

export const signIn = async (body: SignInBody): Promise<string | null> => {
  const response = await fetch(`${process.env.ACCOUNTS_URL}/sessions`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  if (!response.ok) return null;
  const { token } = await response.json();
  return token;
};
