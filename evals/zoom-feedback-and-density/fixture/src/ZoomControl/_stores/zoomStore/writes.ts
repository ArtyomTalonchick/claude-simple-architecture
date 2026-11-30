import { zoomStore } from './zoomStore';

export const increaseZoomInStore = () => zoomStore.setState((state) => ({ zoom: state.zoom + 10 }));

export const decreaseZoomInStore = () => zoomStore.setState((state) => ({ zoom: state.zoom - 10 }));
