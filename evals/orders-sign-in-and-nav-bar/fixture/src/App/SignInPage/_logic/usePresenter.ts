import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { signIn } from './_tasks/signIn';

export const usePresenter = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [isSending, setIsSending] = useState(false);
  const onNameChange = (event: ChangeEvent<HTMLInputElement>) => setName(event.target.value);
  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSending(true);
    try {
      await signIn(name);
      navigate('/');
    } finally {
      setIsSending(false);
    }
  };
  return { name, isSending, onNameChange, onSubmit };
};
