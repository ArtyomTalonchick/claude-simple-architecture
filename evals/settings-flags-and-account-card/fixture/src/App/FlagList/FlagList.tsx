import { FlagSwitch } from './FlagSwitch/FlagSwitch';
import { FlagText } from './FlagText/FlagText';
import { usePresenter } from './_logic/usePresenter';

export const FlagList = () => {
  const { switchFlags, textFlags, errorText, onSave } = usePresenter();
  return (
    <section>
      {errorText && <p>{errorText}</p>}
      {switchFlags.map((flag) => (
        <FlagSwitch key={flag.id} flag={flag} onSave={onSave} />
      ))}
      {textFlags.map((flag) => (
        <FlagText key={flag.id} flag={flag} onSave={onSave} />
      ))}
    </section>
  );
};
