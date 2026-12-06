import { useState } from 'react';
import { sha256Hex } from '../../../utils/checksum/sha256Hex';

export const usePresenter = () => {
  const [text, setText] = useState('');
  const [checksum, setChecksum] = useState<string | null>(null);

  const changeText = (value: string) => {
    setText(value);
    setChecksum(null);
  };

  const showChecksum = async () => {
    setChecksum(await sha256Hex(text));
  };

  return { text, checksum, changeText, showChecksum };
};
