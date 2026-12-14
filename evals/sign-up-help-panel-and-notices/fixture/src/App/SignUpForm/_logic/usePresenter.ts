import { useState, type ChangeEvent } from 'react';
import { emailSchema } from './signUpSchemas';
import { toPasswordHint } from './_utils/toPasswordHint';

export const usePresenter = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const onEmailChange = (event: ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, email: event.target.value }));
  const onPasswordChange = (event: ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, password: event.target.value }));
  const passwordHint = toPasswordHint(form.password);
  return {
    email: form.email,
    password: form.password,
    passwordHint,
    canSubmit: emailSchema.safeParse(form.email).success && passwordHint === '',
    onEmailChange,
    onPasswordChange,
  };
};
