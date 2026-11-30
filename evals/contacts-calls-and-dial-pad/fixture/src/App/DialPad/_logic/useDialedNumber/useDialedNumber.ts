import { useState } from 'react';

const MAX_DIGITS = 11;

export const useDialedNumber = () => {
  const [digits, setDigits] = useState('');
  const addDigit = (digit: string) => setDigits((value) => (value.length < MAX_DIGITS ? value + digit : value));
  const clear = () => setDigits('');
  return { digits, addDigit, clear };
};
