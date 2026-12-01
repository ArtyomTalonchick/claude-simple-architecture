import { formatPhone } from '../../../utils/phone/formatPhone';
import { useDialedNumber } from './useDialedNumber/useDialedNumber';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

export const usePresenter = () => {
  const { digits, addDigit, clear } = useDialedNumber();
  return { keys: KEYS, display: formatPhone(digits), isClearDisabled: digits.length === 0, addDigit, clear };
};
