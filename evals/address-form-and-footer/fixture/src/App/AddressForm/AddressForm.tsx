import { TextField } from '../../ui-kit/TextField/TextField';
import { usePresenter } from './_logic/usePresenter';
import { FormFooter } from './FormFooter/FormFooter';

export const AddressForm = () => {
  const { cityField, streetField, footer } = usePresenter();
  return (
    <form>
      <TextField {...cityField} />
      <TextField {...streetField} />
      <FormFooter {...footer} />
    </form>
  );
};
