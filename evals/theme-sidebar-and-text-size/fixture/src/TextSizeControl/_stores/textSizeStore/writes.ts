import { textSizeStore } from './textSizeStore';

export const increaseTextSizeInStore = () =>
  textSizeStore.setState((state) => ({ textSize: state.textSize + 1 }));

export const decreaseTextSizeInStore = () =>
  textSizeStore.setState((state) => ({ textSize: state.textSize - 1 }));
