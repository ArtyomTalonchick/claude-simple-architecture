import { useState } from 'react';
import type { Field } from '../types';
import { fieldLabels } from './_utils/fieldLabels';
import { numberField } from './_utils/numberField';
import { textField } from './_utils/textField';

export const usePresenter = () => {
  const [fields, setFields] = useState<Field[]>([textField('Title')]);
  const addNumber = () => setFields([...fields, numberField(`Number ${fields.length}`)]);
  return { labels: fieldLabels(fields), addNumber };
};
