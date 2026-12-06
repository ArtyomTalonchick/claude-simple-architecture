import { putFlag } from '../../../../lib/api';
import { useFlagsStore } from '../../_stores/useFlagsStore';

export const updateFlag = async (id: string, value: string) => {
  const saved = await putFlag(id, value);
  useFlagsStore.setState((state) => ({ flags: state.flags.map((flag) => (flag.id === id ? saved : flag)) }));
};
