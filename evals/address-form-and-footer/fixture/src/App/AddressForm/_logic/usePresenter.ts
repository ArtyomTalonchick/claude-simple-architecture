import { useState } from 'react';
import type { TextFieldProps } from '../../../ui-kit/TextField/TextField';
import type { FormFooterProps } from '../FormFooter/FormFooter';

export const usePresenter = () => {
  const [city, setCity] = useState('');
  const [street, setStreet] = useState('');
  const cityField: TextFieldProps = {
    label: 'City',
    value: city,
    onChange: (event) => setCity(event.target.value),
  };
  const streetField: TextFieldProps = {
    label: 'Street',
    value: street,
    onChange: (event) => setStreet(event.target.value),
  };
  const reset = () => {
    setCity('');
    setStreet('');
  };
  const footer: FormFooterProps = {
    note: city && street ? 'Ready to send' : 'Fill in both fields',
    onReset: reset,
  };
  return { cityField, streetField, footer };
};
