import { useState, type ChangeEvent } from 'react';
import { postSubscription } from '../../../lib/api';

export const usePresenter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const changeEmail = (event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value);
  const subscribe = async () => {
    await postSubscription(email);
    setIsSubscribed(true);
  };
  return { email, isSubscribed, changeEmail, subscribe };
};
