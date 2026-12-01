import { useState, type ChangeEvent, type FormEvent } from 'react';
import { signIn } from './_tasks/signIn';

export const usePresenter = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const onEmailChange = (event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value);
  const onPasswordChange = (event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value);
  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const isSignedIn = await signIn({ email, password });
    setError(isSignedIn ? '' : 'Wrong email or password');
  };
  return { email, password, error, onEmailChange, onPasswordChange, onSubmit };
};
