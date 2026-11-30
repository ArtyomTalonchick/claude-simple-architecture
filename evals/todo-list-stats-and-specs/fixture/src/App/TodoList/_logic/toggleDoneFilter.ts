import { useFilterStore } from '../_stores/useFilterStore';

export const toggleDoneFilter = () => {
  useFilterStore.setState((state) => ({ hidesDone: !state.hidesDone }));
};
