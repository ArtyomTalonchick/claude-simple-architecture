import {
  decreaseTextSizeInStore,
  increaseTextSizeInStore,
  useTextSize,
} from '../_stores/textSizeStore/index';

export const usePresenter = () => {
  const textSize = useTextSize();
  return { label: `${textSize} px`, decrease: decreaseTextSizeInStore, increase: increaseTextSizeInStore };
};
