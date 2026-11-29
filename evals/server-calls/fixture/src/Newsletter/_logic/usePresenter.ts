import { useState, type ChangeEvent } from 'react';

export const usePresenter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const changeEmail = (event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value);
  const subscribe = async () => {
    await fetch('/api/subscriptions', { method: 'POST', body: JSON.stringify({ email }) });
    setIsSubscribed(true);
  };
  return { email, isSubscribed, changeEmail, subscribe };
};
