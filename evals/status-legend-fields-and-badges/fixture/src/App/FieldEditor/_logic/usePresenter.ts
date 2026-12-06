import { useState } from 'react';
import type { Field } from '../types';
import { fieldLabels } from './fieldLabels';
import { numberField } from './numberField';
import { textField } from './textField';

export const usePresenter = () => {
  const [fields, setFields] = useState<Field[]>([textField('Title')]);
  const addNumber = () => setFields([...fields, numberField(`Number ${fields.length}`)]);
  return { labels: fieldLabels(fields), addNumber };
};
